"""Run from repository root with Playwright and Chromium."""

from playwright.sync_api import sync_playwright
from pathlib import Path
import os, json

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path=os.getenv("CHROMIUM"), args=["--no-sandbox"]
    )
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route(
        "http://fixture.test/",
        lambda route: route.fulfill(
            body="<style>body{margin:0;height:100vh}</style><flicker-fox-panel></flicker-fox-panel>",
            content_type="text/html",
        ),
    )
    page.goto("http://fixture.test/")
    page.add_script_tag(path="custom_components/flicker_fox/panel.js")
    page.evaluate("""()=>{
 window.fox=document.querySelector('flicker-fox-panel')
 window.data={config:{switches:{},settings:{},profiles:{},animations:{},theme:{}},devices:{d:{name:'Reading room',model:'VZM30-SN',firmware:'1.03',proto:'mqtt',ready:true,online:true,hw:{smartbulbmode:{title:'Smart bulb mode',domain:'select',writable:true,ref:'e:s',value:'Disabled',options:['Disabled','Smart Bulb Mode']}}}},resources:{'e:a':{name:'Table lamps',entity:'light.table',domain:'light'}},bar:['solid','pulse'],pixel:['solid'],builtins:{'KITT Scanner':{effect:'scanner',color:'#ff0000',level:80,speed:1,seconds:10}},revision:0,backups:0,vacation:{},log:[]}
 fox.hass={connection:{},states:{},themes:{darkMode:false},callWS:async({payload:p})=>{if(p.op==='get')return data;if(p.op==='save'){data.config=structuredClone(p.config);data.revision++;return data}}}
 }""")
    page.wait_for_selector("h1")
    page.get_by_text("Button Manager", exact=True).last.click()
    page.set_default_timeout(3500)
    page.get_by_text("Add action", exact=True).click()
    page.get_by_text("Add target", exact=True).click()
    page.get_by_label("Search").fill("light.table")
    page.locator(".results button").first.click()
    assert page.get_by_text("Target 1 — Table lamps", exact=False).count()
    page.get_by_text("Double", exact=True).click()
    page.get_by_text("Add LED response", exact=True).click()
    page.get_by_text("Single ✓", exact=True).click()
    page.get_by_label("Apply specified", exact=False).check()
    page.get_by_label("Brightness %", exact=True).fill("73")
    page.get_by_text("Save changes").click()
    page.wait_for_function("data.revision===1")
    assert (
        page.evaluate("data.config.switches.d.buttons[0].actions[0].brightness") == 73
    )
    page.evaluate("fox.go(4)")
    page.get_by_text("Add notification", exact=True).click()
    page.locator(".picker").first.click()
    page.locator(".results button").first.click()
    page.get_by_text("Save changes").click()
    page.wait_for_function("data.revision===2")
    Path("/tmp/ff-ui.json").write_text(json.dumps(page.evaluate("data.config")))
    for w, h in [(375, 812), (768, 1024), (1366, 850)]:
        page.set_viewport_size({"width": w, "height": h})
        for i in range(11):
            page.evaluate("i=>{fox.h.themes.darkMode=i%2===1;fox.go(i)}", i)
            assert page.evaluate("fox.style.colorScheme") == (
                "dark" if i % 2 else "light"
            )
            assert page.evaluate("fox.scrollWidth<=fox.clientWidth+1"), (w, i)
            assert page.evaluate(
                "[...fox.root.querySelectorAll('button')].every(b=>!b.offsetWidth||b.offsetHeight>=44)"
            )
            if i in (0, 1, 2, 3, 4, 5, 6, 7):
                page.screenshot(path=f"/tmp/ui{w}_{i}.png")
        print(w, "11 views")
    page.set_viewport_size({"width": 375, "height": 812})
    page.evaluate("""()=>{
    fox.go(1)
    data.resources["device:d"]={domain:"device",name:"Table lamps"}
    data.resources["device:multi"]={domain:"device",name:"Multiple outputs"}
    data.resources["e:a"].included=["device:d","device:multi"]
    data.resources["e:b"]={domain:"light",entity:"light.second",name:"Table lamps",included:["device:multi"]}
    data.resources["e:g"]={domain:"light",group:true,entity:"light.group",name:"Reading group"}
    data.resources["label:none"]={domain:"label",name:"Unused"}
    }""")
    page.get_by_text("Add target", exact=True).click()
    assert page.locator("dialog").bounding_box()["width"] >= 350
    assert page.locator(".results button").count() == 4
    page.get_by_label("Resource type").select_option("Light group")
    assert page.locator(".results button").count() == 1
    page.get_by_text("Cancel", exact=True).click()
    page.evaluate("data.resources['e:a'].name='Renamed lamps';fox.draw()")
    assert page.get_by_text("Target 1 — Renamed lamps", exact=False).count()
    page.get_by_label("Action name").fill("Lights on")
    page.get_by_text("Add condition", exact=True).click()
    page.get_by_label("Search").fill("light.table")
    page.locator(".results button").first.click()
    page.locator("summary").filter(has_text="Condition 1").first.click()
    page.get_by_label("Condition name").fill("After dusk")
    page.get_by_text("Double ✓", exact=True).click()
    page.get_by_text("Single ✓", exact=True).click()
    assert page.get_by_label("Action name").input_value() == "Lights on"
    assert page.get_by_label("Condition name").input_value() == "After dusk"
    old = page.evaluate("JSON.stringify(fox.cfg)")
    page.once("dialog", lambda d: d.dismiss())
    page.get_by_text("Delete action", exact=True).click()
    assert old == page.evaluate("JSON.stringify(fox.cfg)")
    page.evaluate("""()=>{
    data.builtins['Power Down']={effect:'fill_down',level:70,color:'#ff0000',speed:1,seconds:6}
    fox.choice='Power Down';fox.go(3)
    }""")
    page.once("dialog", lambda d: d.accept("Red dusk"))
    page.get_by_text("Duplicate animation", exact=True).click()
    page.get_by_label("Color", exact=True).fill("#0055ff")
    page.get_by_label("Duration · seconds", exact=True).fill("12")
    page.get_by_text("Save changes", exact=False).click()
    page.wait_for_function("data.revision===3")
    assert page.evaluate("data.config.animations['Red dusk'].color") == "#0055ff"
    assert page.evaluate("data.builtins['Power Down'].color") == "#ff0000"
    page.evaluate("fox.go(2)")
    page.locator("summary").filter(has_text="Individual LED Testing").click()
    page.get_by_label("Color 7", exact=True).fill("#008899")
    assert page.evaluate("fox.sample.pixels[6].color") == "#008899"
    assert not page.evaluate("fox.dirty")
    page.evaluate("fox.go(7)")
    page.get_by_label("Restore previous settings", exact=True).select_option(
        "scheduled"
    )
    assert page.locator("input[type=datetime-local]").count() == 1
    page.evaluate("fox.go(5)")
    page.once("dialog", lambda d: d.accept("Working profile"))
    page.locator("button").filter(has_text="Save device as preset").click()
    page.get_by_text("Save changes", exact=False).click()
    page.wait_for_function("data.revision===4")
    page.evaluate("fox.go(8)")
    with page.expect_download() as down:
        page.get_by_text("Export all").click()
    down.value.save_as("/tmp/flicker.json")
    obj = json.loads(Path("/tmp/flicker.json").read_text())
    assert obj["schema"] == 2 and obj["version"] == "0.2.0"
    assert (
        obj["data"]["profiles"]["Working profile"]["buttons"][0]["actions"][0]["name"]
        == "Lights on"
    )
    Path("/tmp/ff-ui.json").write_text(json.dumps(obj["data"]))
    page.evaluate("data.devices={};fox.data.devices={};fox.go(0)")
    assert page.get_by_text("Waiting for a switch").count()
    assert not errors, errors
    browser.close()
