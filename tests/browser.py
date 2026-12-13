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
    page.get_by_text("+ Button rule").click()
    page.get_by_label("Target 1").select_option("e:a")
    page.get_by_label("Apply specified", exact=False).check()
    page.get_by_label("Brightness %", exact=True).fill("73")
    page.get_by_text("Save changes").click()
    page.wait_for_function("data.revision===1")
    assert (
        page.evaluate("data.config.switches.d.buttons[0].actions[0].brightness") == 73
    )
    page.evaluate("fox.go(4)")
    page.get_by_text("+ Notification", exact=True).click()
    page.get_by_label("Source", exact=True).select_option("e:a")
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
            if i in (0, 1, 3, 4, 6):
                page.screenshot(path=f"/tmp/ui{w}_{i}.png")
        print(w, "11 views")
    page.evaluate("data.devices={};fox.data.devices={};fox.go(0)")
    assert page.get_by_text("Waiting for a switch").count()
    assert not errors, errors
    browser.close()
