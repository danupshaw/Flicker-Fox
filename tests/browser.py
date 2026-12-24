"""Run from repository root with Playwright and Chromium."""

from playwright.sync_api import sync_playwright
from pathlib import Path
import os, json

with sync_playwright() as p:
    webkit = os.getenv("WEBKIT")
    browser = (
        p.webkit.launch(executable_path=webkit)
        if webkit
        else p.chromium.launch(
            executable_path=os.getenv("CHROMIUM"), args=["--no-sandbox"]
        )
    )
    page = browser.new_page(has_touch=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route(
        "http://fixture.test/",
        lambda route: route.fulfill(
            body="<style>body{margin:0}ha-panel-custom{display:block}</style><ha-panel-custom><flicker-fox-panel-v063></flicker-fox-panel-v063></ha-panel-custom>",
            content_type="text/html",
        ),
    )
    icon = Path("custom_components/flicker_fox/brand/icon.png")
    assert (
        icon.read_bytes()
        == Path("artwork/icons/02-retro-gadget-detective.png").read_bytes()
    )
    page.route(
        "**/flicker_fox_static/0.6.3/icon.png",
        lambda route: route.fulfill(path=str(icon)),
    )
    page.goto("http://fixture.test/")
    page.route(
        "**/flicker_fox_static/0.6.3/panel.js",
        lambda r: r.fulfill(path="custom_components/flicker_fox/panel.js"),
    )
    page.evaluate(
        "customElements.define('flicker-fox-panel',class extends HTMLElement {})"
    )
    page.route(
        "**/flicker_fox_static/0.6.3/loader.js",
        lambda r: r.fulfill(path="custom_components/flicker_fox/loader.js"),
    )
    page.evaluate(
        "customElements.define('flicker-fox-panel-v040',class extends HTMLElement {});customElements.define('flicker-fox-panel-v041',class extends HTMLElement {})"
    )
    page.add_script_tag(
        url="http://fixture.test/flicker_fox_static/0.6.3/loader.js", type="module"
    )
    page.evaluate("""()=>{
 window.loader=document.querySelector('flicker-fox-panel-v063')
 window.data={config:{switches:{},settings:{},profiles:{},animations:{},theme:{}},devices:{d:{name:'Reading room',model:'VZM30-SN',firmware:'1.03',proto:'mqtt',ready:true,online:true,hw:{smartbulbmode:{title:'Smart bulb mode',domain:'select',writable:true,ref:'e:s',value:'Disabled',options:['Disabled','Smart Bulb Mode']}}}},resources:{'e:a':{name:'Table lamps',entity:'light.table',domain:'light'}},bar:['solid','pulse'],pixel:['solid'],builtins:{'KITT Scanner':{effect:'scanner',color:'#ff0000',level:80,speed:1,seconds:10}},revision:0,backups:0,vacation:{},log:[]}
 loader.hass={connection:{},states:{},themes:{darkMode:false},callWS:async({payload:p})=>{if(p.op==='get')return data;if(p.op==='save'){data.config=structuredClone(p.config);data.revision++;return data}}}
 }""")
    page.wait_for_selector("h1")
    page.evaluate("window.fox=loader.app;clearInterval(fox.refresh)")
    assert page.evaluate(
        "fox.scroller.clientHeight===innerHeight && loader.offsetHeight>0"
    )
    page.wait_for_function("fox.root.querySelector('.logo img').naturalWidth>0")
    tip = page.locator("h1 .info")
    tip.hover()
    assert page.locator("h1 .tip").is_visible()
    assert page.locator("h1 .tip").bounding_box()["y"] - tip.bounding_box()["y"] < 55
    tip.focus()
    page.keyboard.press("Escape")
    assert not page.locator("h1 .tip").is_visible()
    page.get_by_text("Button Manager", exact=True).last.click()
    page.set_default_timeout(3500)
    page.get_by_text("Add action", exact=True).click()
    page.get_by_text("Add target", exact=True).click()
    page.get_by_label("Search").fill("light.table")
    page.locator(".results button").first.click()
    assert page.get_by_role("button", name="OK", exact=True).is_visible()
    page.get_by_role("button", name="OK", exact=True).click()
    assert page.get_by_text("Target 1 — Table lamps", exact=False).count()
    page.evaluate("""()=>{
      fox.h.states['light.table']={attributes:{
        effect_list:['Glow','Spark'],supported_color_modes:['rgb','color_temp'],
        min_color_temp_kelvin:2200,max_color_temp_kelvin:6500,
      }};
      fox.h.states['light.alt']={attributes:{
        effect_list:['Glow','Other'],supported_color_modes:['rgb','color_temp'],
        min_color_temp_kelvin:2700,max_color_temp_kelvin:5000,
      }};
      data.resources['e:alt']={domain:'light',name:'Another lamp',entity:'light.alt'};
      window.effectAction=fox.s.buttons[0].actions[0];
      effectAction.targets.push('e:alt');
      effectAction.fixed=true;
      effectAction.effect='Spark';
      fox.draw();
    }""")
    light_effect = page.get_by_label("Light effect", exact=True)
    assert light_effect.input_value() == "Spark"
    assert light_effect.locator("option").all_text_contents() == [
        "Leave unchanged",
        "Glow",
        "Saved · Spark (not shared by selected lights)",
    ]
    page.get_by_role("button", name="Choose color", exact=True).first.click()
    assert page.get_by_label("Kelvin slider").get_attribute("min") == "2700"
    assert page.get_by_label("Kelvin slider").get_attribute("max") == "5000"
    assert "linear-gradient" in page.get_by_label("Kelvin slider").evaluate(
        "(e)=>getComputedStyle(e).backgroundImage"
    )
    page.get_by_role("button", name="Cancel", exact=True).click()
    light_effect.select_option("Glow")
    assert page.evaluate("effectAction.effect") == "Glow"
    page.evaluate("""()=>{
      effectAction.targets=['e:a'];delete effectAction.effect;delete effectAction.fixed;
      delete data.resources['e:alt'];fox.draw();
    }""")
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
            assert page.locator("h1").is_visible()
            assert page.evaluate("fox.scroller.clientHeight===innerHeight")
            assert page.evaluate("fox.scrollWidth<=fox.clientWidth+1"), (w, i)
            assert page.evaluate(
                "Array.from(fox.root.querySelectorAll('.tools button')).every(b=>{const s=getComputedStyle(b);return parseFloat(s.paddingTop)+parseFloat(s.borderTopWidth)===5&&parseFloat(s.paddingBottom)+parseFloat(s.borderBottomWidth)===5&&b.clientHeight>25})"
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
    data.resources["label:none"]={domain:"label",name:"Table lamps"}
    data.resources["e:a"].included.push("label:none")
    fox.s.buttons[0].actions[0].legacyTargets=["label:none"]
    fox.s.buttons[0].actions[0].targets=[]
    fox.draw()
    }""")
    assert page.get_by_text("Action paused · review targets", exact=True).is_visible()
    assert (
        "label:none" in page.get_by_text("Previous targets:", exact=False).inner_text()
    )
    page.get_by_role("button", name="Review targets", exact=True).click()
    assert page.locator("dialog").bounding_box()["width"] >= 350
    assert page.locator(".results button").count() == 3
    assert page.get_by_text("0 selected", exact=True).is_visible()
    organization = page.get_by_label("Device, area, floor or label", exact=True)
    organization.select_option("label:none")
    assert page.locator(".result-row").count() == 1
    assert "light.table" in page.locator(".result-row").first.inner_text()
    organization.select_option("")
    page.get_by_label("Resource type").select_option("Light group")
    assert page.locator(".results button").count() == 1
    page.get_by_text("Cancel", exact=True).click()
    assert page.evaluate(
        "fox.s.buttons[0].actions[0].legacyTargets[0] === 'label:none'"
    )
    page.get_by_role("button", name="Review targets", exact=True).click()
    page.get_by_label("Search", exact=True).fill("light.table")
    page.locator(".result-row").first.click()
    page.get_by_role("button", name="OK", exact=True).click()
    page.get_by_text("Save changes", exact=False).click()
    page.wait_for_function("!fox.dirty")
    assert page.evaluate("""()=>{
      const action=data.config.switches.d.buttons[0].actions[0];
      return JSON.stringify(action.targets)==='["e:a"]'&&!action.legacyTargets;
    }""")
    page.evaluate("fox.load()")
    assert (
        page.locator("summary")
        .filter(has_text="Target 1 — Table lamps")
        .first.get_by_text("light.table", exact=True)
        .count()
    )
    page.locator("summary").filter(has_text="Target 1 — Table lamps").first.evaluate(
        "el=>el.parentElement.open=true"
    )
    assert (
        page.locator(".target-id")
        .get_by_text("light.table", exact=True)
        .first.is_visible()
    )
    page.evaluate("data.resources['e:a'].name='Renamed lamps';fox.draw()")
    assert page.get_by_text("Target 1 — Renamed lamps", exact=False).count()
    page.get_by_label("Action name").fill("Lights on")
    assert page.locator("summary").filter(has_text="Action 1 — Lights on").count()
    page.get_by_label("Action name").fill("")
    assert not page.locator("summary").filter(has_text="Action 1 — Lights on").count()
    page.get_by_label("Action name").fill("Lights on")
    action = (
        page.locator("details")
        .filter(has=page.locator("summary").filter(has_text="Action 1 — Lights on"))
        .last
    )
    page.get_by_label("Action type").first.focus()
    page.get_by_label("Action type").first.select_option("downStep")
    assert page.get_by_label("Only adjust lights that are on").is_visible()
    assert page.get_by_label("Action type").first.evaluate(
        "(el)=>el===el.getRootNode().activeElement"
    )
    page.get_by_label("Action type").first.select_option("on")
    page.get_by_label("Apply specified", exact=False).check()
    page.get_by_label("Brightness % slider", exact=True).fill("73")
    assert page.get_by_label("Brightness %", exact=True).input_value() == "73"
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
    page.wait_for_function("data.revision===4")
    assert page.evaluate("data.config.animations['Red dusk'].color") == "#0055ff"
    assert page.evaluate("data.builtins['Power Down'].color") == "#ff0000"
    page.evaluate("fox.go(2)")
    page.locator("summary").filter(has_text="Individual LED Testing").click()
    page.get_by_label("Color 7", exact=True).fill("#008899")
    assert page.evaluate("fox.sample.pixels[6].color") == "#008899"
    assert not page.evaluate("fox.dirty")
    page.evaluate("fox.go(7)")
    page.get_by_label("When should Guest Mode end?", exact=True).select_option(
        "scheduled"
    )
    assert page.locator("input[type=datetime-local]").count() == 1
    page.evaluate("fox.go(5)")
    page.once("dialog", lambda d: d.accept("Working profile"))
    page.locator("button").filter(has_text="Save device as preset").click()
    page.get_by_text("Save changes", exact=False).click()
    page.wait_for_function("data.revision===5")
    page.evaluate("fox.go(8)")
    with page.expect_download() as down:
        page.get_by_text("Export all").click()
    down.value.save_as("/tmp/flicker.json")
    obj = json.loads(Path("/tmp/flicker.json").read_text())
    assert obj["schema"] == 4 and obj["version"] == "0.6.3"
    assert (
        obj["data"]["profiles"]["Working profile"]["buttons"][0]["actions"][0]["name"]
        == "Lights on"
    )
    Path("/tmp/ff-ui.json").write_text(json.dumps(obj["data"]))
    # Real Chromium input at the margins, over forms and over the list dialog.
    page.set_viewport_size({"width": 1440, "height": 480})
    page.evaluate("""()=>{
      for(const key of ['doubletapuptoparam55','doubletapdowntoparam56','brightnesslevelfordoubletapup','brightnesslevelfordoubletapdown','auxswitchuniquescenes','ramprate']){
       data.devices.d.hw[key]={ref:"e:"+key,title:key,domain:"number",value:"1",writable:true,min:0,max:100}
      }
      data.devices.d.hw.temperature={ref:"e:t",title:"Temperature",domain:"sensor",value:"21",unit_of_measurement:"°C"}
      data.resources["e:t"]={name:"Temperature",entity:"sensor.temp",domain:"sensor"}
      for(let i=0;i<65;i++)data.resources["e:l"+i]={name:"Bulb "+i,entity:"light.l"+i,domain:"light"};
    }""")
    for view in range(11):
        page.evaluate(
            """v=>{fox.go(v);for(let d of fox.root.querySelectorAll("details"))d.open=true;fox.scroller.scrollTop=0}""",
            view,
        )
        assert page.evaluate("fox.scroller.scrollHeight>fox.scroller.clientHeight"), (
            view
        )
        page.locator("h1").wait_for(state="visible")
        top = page.locator("h1").evaluate("el=>el.getBoundingClientRect().y")
        page.mouse.move(20, 260)
        page.mouse.wheel(0, 190)
        page.wait_for_function("fox.scroller.scrollTop>0")
        assert page.locator("h1").evaluate("el=>el.getBoundingClientRect().y") < top, (
            view
        )
        page.evaluate("fox.scroller.scrollTop=0")
        page.mouse.move(690, 285)
        for _ in range(4):
            page.mouse.wheel(0, 8.25)
        page.wait_for_function("fox.scroller.scrollTop>0")
    page.evaluate("fox.go(6)")
    assert page.get_by_text("Advanced Electrical Settings", exact=False).count()
    assert page.get_by_text("Upper double tap · P53 & P55", exact=False).count()
    page.evaluate(
        """()=>{fox.root.querySelector("summary [data-reading=\'e:t\']").closest("details").open=false;fox.hass={...fox.h,states:{"sensor.temp":{state:"22",attributes:{unit_of_measurement:"°C"}}}}}"""
    )
    assert (
        page.locator("summary [data-reading='e:t']").first.inner_text().strip()
        == "22 °C"
    )
    page.screenshot(path="/tmp/hardware.png")
    page.evaluate("fox.go(2)")
    page.locator("summary").filter(has_text="Brightness Meter Settings").click()
    page.get_by_label("Respond to").select_option("automation")
    assert "blueprint_import" in page.get_by_text(
        "Import brightness automation"
    ).get_attribute("href")
    page.get_by_label("Respond to").select_option("any")
    page.get_by_text("Add target", exact=True).first.click()
    page.locator(".results").hover()
    page.mouse.wheel(0, 200)
    page.wait_for_function("fox.root.querySelector('.results').scrollTop>0")
    page.get_by_label("Search").fill("light.table")
    page.locator(".results button").first.click()
    page.get_by_role("button", name="OK", exact=True).click()
    assert page.evaluate("fox.s.meter.targets[0]") == "e:a"
    page.evaluate("fox.go(3)")
    page.get_by_label("Animation", exact=True).select_option("KITT Scanner")
    page.get_by_text("Edit animation", exact=True).first.click()
    page.get_by_label("Firmware speed").press("End")
    assert page.evaluate("fox.cfg.animations['KITT Scanner'].speed") == 2
    page.get_by_label("Animation", exact=True).select_option("Red dusk")
    page.get_by_label("Animation name").fill("Evening")
    page.evaluate("fox.go(4)")
    page.get_by_label("Response", exact=True).first.select_option("Red dusk")
    page.locator("summary").filter(has_text="Playback overrides").first.evaluate(
        "x=>x.parentElement.open=true"
    )
    page.get_by_label("Override Intensity", exact=False).first.check()
    page.get_by_label("Intensity", exact=True).first.fill("52")
    assert page.evaluate("fox.s.rules[0].overrides.level") == 52
    assert page.evaluate("fox.cfg.animations['Red dusk'].level") == 70
    page.get_by_label("Override Intensity", exact=False).first.uncheck()
    assert page.evaluate("Object.keys(fox.s.rules[0].overrides).length") == 0
    page.get_by_label("Override Speed", exact=False).first.check()
    page.get_by_label("Speed", exact=True).first.fill("1.5")
    Path("/tmp/ff-ui.json").write_text(json.dumps(page.evaluate("fox.cfg")))
    page.set_viewport_size({"width": 390, "height": 780})
    page.evaluate("fox.go(2)")
    assert page.locator("main details[open]").count() == 0
    page.locator("main details summary").first.click()
    page.evaluate("fox.draw()")
    assert page.locator("main details[open]").count() == 1
    page.evaluate("fox.go(0);fox.go(2)")
    assert page.locator("main details[open]").count() == 0
    page.evaluate("fox.root.querySelectorAll('main details').forEach(d=>d.open=true)")
    if not webkit:
        session = page.context.new_cdp_session(page)
        session.send("Emulation.setTouchEmulationEnabled", {"enabled": True})
        for kind, y in [
            ("touchStart", 610),
            ("touchMove", 500),
            ("touchMove", 360),
            ("touchEnd", 0),
        ]:
            session.send(
                "Input.dispatchTouchEvent",
                {"type": kind, "touchPoints": [{"x": 225, "y": y}] if y else []},
            )
        page.wait_for_function("fox.scroller.scrollTop>0")
    page.wait_for_timeout(300)
    page.evaluate("fox.scroller.scrollTop=0")
    page.screenshot(path="/tmp/meter.png")
    page.evaluate("""()=>{
        const d=fox.data.devices.d
        d.hw.localprotection={...d.hw.smartbulbmode,value:'Disabled'}
        fox.data.devices.b=structuredClone(d)
        fox.data.devices.b.name='Office'
        fox.go(7)
        window.ops=[]
        fox.physical=async(op,keys,options)=>ops.push({op,keys,options})
    }""")
    page.get_by_text("Select all", exact=True).click()
    page.get_by_label("When should Guest Mode end?", exact=True).select_option(
        "scheduled"
    )
    page.get_by_label("Shared end date and time").fill("2035-07-01T09:00")
    page.get_by_text("Enable Guest Mode for selected", exact=True).click()
    assert (
        page.get_by_label("Guest Mode ends at · Office").input_value()
        == "2035-07-01T09:00"
    )
    page.get_by_label("Guest Mode ends at · Office").fill("2035-08-01T10:00")
    assert page.evaluate("fox.guestKeys.length===1&&fox.guestKeys[0]==='d'")
    assert (
        page.get_by_text(
            "Pending changes — Guest Mode not yet enabled", exact=True
        ).count()
        == 3
    )
    assert (
        page.get_by_role(
            "button", name="Enable Guest Mode for selected", exact=True
        ).get_attribute("class")
        != "primary"
    )
    assert page.evaluate("""[...fox.root.querySelectorAll('input[type=datetime-local]')].every(el=>{
      const outer=el.closest('.card').getBoundingClientRect(), inner=el.getBoundingClientRect();
      return inner.left>outer.left && inner.right<outer.right;
    })""")
    page.get_by_text("Enable Guest Mode until scheduled time", exact=True).last.click()
    assert page.evaluate("ops.map(o=>[o.keys,o.options.local])") == [
        [["d", "b"], "2035-07-01T09:00"],
        [["b"], "2035-08-01T10:00"],
    ]
    page.evaluate("fox.data.vacation={b:{},d:{}};fox.draw()")
    assert page.get_by_text("Schedule changes not yet applied", exact=True).count() == 3
    assert page.get_by_text(
        "Existing schedules remain active until you apply changes.", exact=False
    ).count()
    page.get_by_text("Disable Guest Mode for all", exact=True).click()
    assert page.evaluate("ops.at(-1).keys") == ["d", "b"]
    for kind, value, label in [
        ("color", 255, "color"),
        ("intensity", 101, "brightness"),
    ]:
        review = page.evaluate(
            """([kind,value])=>{
            const d=fox.data.devices.d, name='defaultled2'+kind+'whenon'
            d.hw[name]={title:name,domain:'number',value:42}
            return fox.proposed(d,name,value,{})
        }""",
            [kind, value],
        )
        assert (
            "Follow the whole bar’s " + label in review and "LED 2 " + label in review
        )
        assert "chip" in review if kind == "color" else "42%" in review
    page.evaluate("""()=>{
      Object.assign(data.resources, {
        "area:other":{domain:"area",name:"Bedroom"},
        "area:empty":{domain:"area",name:"Hall"},
        "floor:upper":{domain:"floor",name:"Upper"},
        "label:blue":{domain:"label",name:"Blue"}
      });
      data.devices.b.included=["area:other","floor:upper","label:blue"];
      fox.go(0);fox.mark();window.filteredDraft=JSON.stringify(fox.cfg);
    }""")
    for filter_id in ("area:other", "floor:upper", "label:blue", "area:empty"):
        page.get_by_role("button", name="Filter switches").click()
        page.get_by_label("Area, floor or label").select_option(filter_id)
        page.get_by_text("Apply filter", exact=True).click()
        dropdown = page.get_by_label("Switch", exact=True)
        assert dropdown.input_value() == ""
        assert dropdown.locator('option[value="d"]').count() == 0
        assert dropdown.locator('option[value="b"]').count() == int(
            filter_id != "area:empty"
        )
        assert page.evaluate("JSON.stringify(fox.cfg)===filteredDraft")
        assert page.evaluate("""()=>{
          const b=fox.root.querySelector('select[aria-label="Switch"]').getBoundingClientRect();
          return [...fox.root.querySelectorAll('.filter-icon')].every(x=>{
            const r=x.getBoundingClientRect();
            return r.top<b.bottom && r.bottom>b.top && r.right<=innerWidth;
          });
        }""")
    assert page.get_by_role("heading", name="No devices in this area").is_visible()
    page.get_by_role("button", name="Clear switch filter").click()
    assert page.get_by_label("Switch", exact=True).input_value() == "d"
    page.set_viewport_size({"width": 1200, "height": 840})
    page.evaluate("""()=>{data.vacation={};fox.go(4)}""")
    assert page.locator("h1").inner_text() == "LED Bar Automations & Notifications"
    notification = page.get_by_label("Notification name").first
    notification.fill("Front door opened")
    assert (
        page.locator("summary")
        .filter(has_text="Notification 1 — Front door opened")
        .count()
    )
    notification.fill("")
    assert page.evaluate("fox.s.rules[0].name") == "Notification 1"
    notification.fill("Front door opened")
    page.evaluate("fox.go(2)")
    assert page.get_by_text("Reservations block", exact=False).count()
    page.evaluate("fox.physicalButton='down';fox.tap='single';fox.go(1)")

    def choose_button(query):
        page.get_by_text("Copy button settings", exact=True).click()
        page.get_by_label("Search", exact=True).fill(query)
        page.locator(".results button").first.click()

    choose_button("Reading room")
    page.get_by_text("Cancel copy", exact=True).click()
    assert page.evaluate("fox.s.buttons.every(b=>b.button!=='down')")
    choose_button("Reading room")
    page.once("dialog", lambda d: d.accept())
    page.get_by_text("Copy to draft", exact=True).click()
    page.wait_for_function("fox.s.buttons.some(b=>b.button==='down')")
    assert page.evaluate(
        """()=>{let rows=k=>fox.s.buttons.filter(b=>b.button===k).map(({button,...b})=>b);return JSON.stringify(rows('up'))===JSON.stringify(rows('down'))}"""
    )
    page.get_by_label("Assignment name").first.fill("Independent")
    assert page.evaluate("fox.s.buttons[0].name!=='Independent'")
    page.evaluate("""()=>{
        const s=fox.cfg.switches.b=structuredClone(fox.s)
        s.buttons=[{name:"Copied",button:"config",gesture:"single",enabled:false,conditions:[{source:"e:a",op:"is",state:"on",name:"Night"}],actions:[{kind:"play",name:"Dusk",animation:"Red dusk",overrides:{level:45}},{kind:"on",targets:["e:a"],name:"Lamps"}]}]
        s.rules=[{...structuredClone(s.rules[0]),trigger:"button",button:"config",gesture:"single",source:"",name:"Linked"}]
        s.hardware={output:"Never copy"}
        s.meter={mode:"any",targets:["e:a"],indicator:80}
        fox.draw()
    }""")
    choose_button("Office")
    page.get_by_label("Copy scope").select_option("one")
    page.evaluate(
        """()=>{fox.cfg.switches.b.buttons[0].actions.push({kind:"hold",targets:["e:a"],step:5});fox.draw()}"""
    )
    assert page.get_by_text("Continuous dimming requires Hold.", exact=True).count()
    assert not page.get_by_text("Copy to draft", exact=True).count()
    page.evaluate("fox.cfg.switches.b.buttons[0].actions.pop();fox.draw()")
    page.get_by_label("Destination gesture").select_option("double")
    page.get_by_label("Also replace switch-wide").check()
    page.locator(".picker").first.click()
    page.get_by_label("Search", exact=True).fill("light.second")
    page.locator(".results button").first.click()
    page.once("dialog", lambda d: d.dismiss())
    page.get_by_text("Copy to draft", exact=True).click()
    assert page.evaluate("!fox.s.buttons.some(b=>b.name==='Copied')")
    page.once("dialog", lambda d: d.accept())
    page.get_by_text("Copy to draft", exact=True).click()
    page.wait_for_function("fox.s.buttons.some(b=>b.name==='Copied')")
    assert page.evaluate(
        """()=>{const b=fox.s.buttons.find(b=>b.name==='Copied');return b.button==='down'&&b.gesture==='double'&&!b.enabled&&b.conditions[0].source==='e:b'&&b.actions[1].targets[0]==='e:b'&&b.actions[0].animation==='Red dusk'&&b.actions[0].overrides.level===45&&fox.s.meter.targets[0]==='e:b'&&!fox.s.hardware?.output&&fox.cfg.switches.b.buttons[0].actions[1].targets[0]==='e:a'&&fox.s.rules.some(r=>r.name==='Linked'&&r.button==='down')}"""
    )
    page.get_by_text("Save changes", exact=False).click()
    page.get_by_role("button", name="Save as disabled", exact=True).click()
    page.wait_for_function("!fox.dirty")
    page.evaluate("fox.go(4)")
    assert (
        page.locator("summary")
        .filter(has_text="Notification 1 — Front door opened")
        .count()
    )
    Path("/tmp/ff-copy.json").write_text(json.dumps(page.evaluate("fox.cfg")))
    page.evaluate(
        """()=>{fox.go(5);window.previous=JSON.stringify(fox.cfg);for(let x of fox.root.querySelectorAll("details"))x.open=true}"""
    )
    page.once("dialog", lambda d: d.accept())
    page.get_by_text("Preview configuration changes", exact=True).first.click()
    page.once("dialog", lambda d: d.accept())
    page.get_by_text("Discard profile preview", exact=True).click()
    assert page.evaluate("previous===JSON.stringify(fox.cfg)")
    page.evaluate("fox.go(7)")
    assert page.get_by_text("Guest Mode — Individual Switches").count()
    assert page.get_by_text("Guest Mode — Multiple Switches").count()

    page.set_viewport_size({"width": 960, "height": 720})
    for palette in ("sand", "coastal", "forest", "indigo"):
        for mode in ("light", "dark"):
            for v in range(11):
                page.evaluate(
                    """([palette,mode,v])=>{fox.cfg.theme={light:palette,dark:palette,primary:mode,control:'primary'};fox.go(v)}""",
                    [palette, mode, v],
                )
                assert page.evaluate(
                    """()=>{const field=fox.root.querySelector('select');return fox.scroller.clientHeight>0&&getComputedStyle(field).backgroundColor!==getComputedStyle(fox).backgroundColor}"""
                )
                page.screenshot(path=f"/tmp/theme-{palette}-{mode}-{v}.jpg", quality=65)
    page.evaluate("fox.go(1)")
    for width in (375, 460, 600, 720, 840, 1024):
        page.set_viewport_size({"width": width, "height": 780})
        assert page.evaluate("""()=>{
          const actions=[...fox.root.querySelectorAll('.section-actions button')];
          const boxes=actions.map(b=>b.getBoundingClientRect());
          return boxes.every((a,i)=>a.width>0&&boxes.slice(i+1).every(b=>
            a.right+4<=b.left||b.right+4<=a.left||a.bottom+4<=b.top||b.bottom+4<=a.top))
        }""")
    contrast = page.evaluate("""()=>{
      const ctx=document.createElement("canvas").getContext("2d");
      const luminance=style=>{
        ctx.clearRect(0,0,1,1);ctx.fillStyle=style;ctx.fillRect(0,0,1,1);
        return [...ctx.getImageData(0,0,1,1).data].slice(0,3).map(x=>x/255)
          .map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4)
          .reduce((sum,x,i)=>sum+x*[0.2126,0.7152,0.0722][i],0)
      };
      return ["sand","coastal","forest","indigo"].flatMap(palette=>["light","dark"].map(mode=>{
        fox.cfg.theme={light:palette,dark:palette,primary:mode,control:"primary"};
        fox.draw();
        const style=getComputedStyle(fox.root.querySelector(".slots .on"));
        const a=luminance(style.color),b=luminance(style.backgroundColor);
        return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
      }));
    }""")
    assert min(contrast) >= 4.5, contrast
    print("Selected button contrast minimum", round(min(contrast), 2), "to 1")
    print("Button copies, notifications, profile undo and 88 theme views passed")
    page.evaluate("""()=>{
      fox.go(1); fox.physicalButton='up';fox.tap='single';fox.draw();
      window.previewCalls=[];
      const backend=fox.h.callWS;
      fox.h.callWS=async args=>{
        const p=args.payload;
        previewCalls.push(p.op);
        if(p.op==='validate_exchange')return p.document;
        if(p.op==='display')return [{index:7,effect:'solid',level:65,color:'#00ff00',remaining:null,source:'commanded'}];
        return backend(args)
      };
      data.exchange={schema:1,actions:["step","service"],conditions:["is"],gestures:["single"]};
    }""")
    page.get_by_role("button", name="Favorites / config", exact=True).click()
    assert page.get_by_label("Physical button").input_value() == "config"
    page.get_by_label("Physical button").select_option("up")
    assert (
        page.get_by_role("button", name="Upper paddle", exact=True).get_attribute(
            "aria-pressed"
        )
        == "true"
    )
    page.get_by_text("Add target", exact=True).first.click()
    page.get_by_label("Search").fill("light.second")
    page.locator(".results button").first.click()
    assert page.get_by_text("2 selected", exact=True).count()
    page.get_by_label("Search").fill("nothing")
    assert page.get_by_text("2 selected", exact=True).count()
    page.get_by_text("Cancel", exact=True).click()
    assert page.evaluate(
        "fox.s.buttons.find(b=>b.button==='up').actions[0].targets.length===1"
    )
    assert page.evaluate("previewCalls.every(op=>op==='get'||op==='display')")
    page.locator("summary").filter(has_text="Target 1").first.evaluate(
        "el=>el.parentElement.open=true"
    )
    page.get_by_role("button", name="Edit targets", exact=True).first.click()
    assert page.get_by_text("1 selected", exact=True).is_visible()
    page.set_viewport_size({"width": 375, "height": 812})
    page.get_by_role("button", name="Cancel", exact=True).click()
    page.evaluate("""()=>{
      for(let i=0;i<8;i++)data.resources['e:long'+i]={
        name:'Long resource '+i+' '+('unbroken'.repeat(14)),domain:'light',entity:'light.'+('identifier'.repeat(14))+i
      };
    }""")
    page.get_by_role("button", name="Edit targets", exact=True).first.click()
    page.get_by_label("Search", exact=True).fill("Long resource")
    for i in range(8):
        page.locator(".result-row").nth(i).tap()
    assert page.get_by_text("9 selected", exact=True).is_visible()
    assert page.get_by_text(
        "Scroll for more selected targets", exact=False
    ).is_visible()
    assert page.locator(".result-row").evaluate_all(
        "(rows)=>rows.every(r=>r.scrollWidth<=r.clientWidth+1)"
    )
    assert page.locator(".selected-list").evaluate(
        "(r)=>r.scrollHeight>r.clientHeight&&r.scrollWidth<=r.clientWidth+1"
    )
    page.get_by_role("button", name="Cancel", exact=True).click()
    page.get_by_role("button", name="Edit targets", exact=True).first.click()
    assert page.get_by_text("1 selected", exact=True).is_visible()
    page.get_by_label("Search", exact=True).fill("light.second")
    page.locator(".result-row").first.tap()
    assert page.get_by_text("2 selected", exact=True).is_visible()
    page.get_by_role("button", name="OK", exact=True).tap()
    assert (
        page.evaluate(
            "fox.s.buttons.find(b=>b.button==='up').actions[0].targets.join(',')"
        )
        == "e:a,e:b"
    )
    page.get_by_role("button", name="Edit targets", exact=True).first.click()
    assert page.get_by_text("2 selected", exact=True).is_visible()
    page.get_by_role("button", name="Remove Table lamps", exact=True).click()
    assert page.get_by_text("1 selected", exact=True).is_visible()
    page.get_by_role("button", name="OK", exact=True).click()
    page.evaluate("fox.go(0)")
    page.wait_for_function("fox.physicalDisplay?.values[0]?.index===7")
    page.wait_for_function(
        """fox.root.querySelector('[data-led="7"]').style.background.includes('0, 255, 0')"""
    )
    page.evaluate("fox.go(3)")
    page.get_by_label("Animation", exact=True).select_option("Red dusk")
    page.get_by_text("Edit animation", exact=True).first.click()
    page.get_by_role("button", name="Choose color", exact=True).first.click()
    page.get_by_label("Hex", exact=True).fill("#oops")
    assert page.get_by_role("button", name="Use color").is_disabled()
    page.get_by_label("Search named colors").fill("cornflowerblue")
    page.get_by_role("button", name="Cornflower Blue").click()
    assert page.get_by_label("Hex", exact=True).input_value() == "#6495ed"
    page.locator("dialog summary").filter(has_text="White warmth").click()
    page.get_by_role("button", name="2700 K", exact=True).click()
    assert page.get_by_label("Kelvin", exact=True).input_value() == "2700"
    page.get_by_role("button", name="Use color").click()
    assert page.evaluate("fox.cfg.animations['Red dusk'].color!=='#0055ff'")
    page.evaluate("fox.go(1);fox.physicalButton='up';fox.tap='single';fox.draw()")
    page.get_by_text("Share selected gesture", exact=True).click()
    export = page.get_by_label("Automation JSON").input_value()
    page.get_by_role("button", name="Close", exact=True).click()
    page.get_by_text("Create with AI", exact=True).click()
    page.get_by_label("Describe your automation").fill("Brighten the example lamp.")
    page.get_by_text("Generate prompt", exact=True).click()
    prompt = page.get_by_label("Review prompt").input_value()
    assert (
        "v0.6.3" in prompt and '"onlyOn":true' in prompt and "Table lamps" not in prompt
    )
    page.get_by_text("Involved devices · 0", exact=True).click()
    page.get_by_label("Search", exact=True).fill("light.table")
    page.locator(".results button").first.click()
    page.get_by_role("button", name="OK", exact=True).click()
    page.get_by_text("Generate prompt", exact=True).click()
    reduced = page.get_by_label("Review prompt").input_value()
    assert '"ref":"e:a"' in reduced and '"ref":"e:b"' not in reduced
    page.get_by_role("button", name="Inovelli switches involved · 0").click()
    page.get_by_role("button", name="Reading room Inovelli switch", exact=False).click()
    page.get_by_role("button", name="OK", exact=True).click()
    page.get_by_text("Generate prompt", exact=True).click()
    switches = page.get_by_label("Review prompt").input_value()
    assert (
        '"adapter":"Zigbee2MQTT"' in switches
        and '"ledSegmentsBottomToTop":[1,2,3,4,5,6,7]' in switches
    )
    assert "light.second" not in switches and "Office" not in switches
    Path("/tmp/ff62-prompt.txt").write_text(switches)
    example = json.loads(prompt.split("Valid example: ", 1)[1].split("\n\n", 1)[0])
    Path("/tmp/ff-ai.json").write_text(json.dumps(example))
    page.get_by_role("button", name="Close", exact=True).click()
    page.get_by_text("Import automation", exact=True).click()
    page.get_by_label("Automation JSON").fill(export)
    page.get_by_text("Review import", exact=True).click()
    page.get_by_role("button", name="Choose target", exact=True).first.click()
    page.get_by_label("Search").fill("light.table")
    page.locator(".results button").first.click()
    page.get_by_text("Add disabled to draft", exact=True).click()
    page.wait_for_function("fox.imported")
    assert page.evaluate("fox.s.buttons.at(-1).enabled===false")
    before = page.evaluate("data.revision")
    page.get_by_text("Save changes", exact=False).click()
    page.get_by_role("button", name="Cancel", exact=True).click()
    assert page.evaluate("data.revision") == before
    page.get_by_text("Save changes", exact=False).click()
    page.get_by_role("button", name="Save as disabled").click()
    page.wait_for_function("!fox.dirty")
    assert page.evaluate("fox.s.buttons.at(-1).enabled===false")
    Path("/tmp/ff-roundtrip.json").write_text(json.dumps(page.evaluate("fox.cfg")))
    print(
        "Switch control, selector cancellation, LED readback, color, AI and portable round trip passed"
    )
    print("Scrolling, touch, dialog, studio, meter, hardware and overrides passed")
    page.evaluate("data.devices={};fox.data.devices={};fox.go(0)")
    assert page.get_by_text("Waiting for a switch").count()
    assert not errors, errors
    for failure in ("asset", "syntax", "socket", "data"):
        tab = browser.new_page()
        tab.set_default_timeout(5000)
        tab.route(
            "http://fixture.test/",
            lambda r: r.fulfill(
                body="""<flicker-fox-panel-v063></flicker-fox-panel-v063><script type="module" src="/loader.js"></script>""",
                content_type="text/html",
            ),
        )
        tab.route(
            "**/loader.js",
            lambda r: r.fulfill(path="custom_components/flicker_fox/loader.js"),
        )

        def bundle(r):
            if failure == "asset":
                r.abort()
            elif failure == "syntax":
                r.fulfill(body="const !", content_type="text/javascript")
            else:
                r.fulfill(path="custom_components/flicker_fox/panel.js")

        tab.route("**/panel.js", bundle)
        tab.goto("http://fixture.test/")
        tab.evaluate(
            """f=>document.querySelector('flicker-fox-panel-v063').hass={callWS:async()=>{if(f==='socket')throw Error('private detail');return {devices:{},config:null}}}""",
            failure,
        )
        notice = tab.get_by_role("alert")
        assert "0.6.3 failed to load" in notice.inner_text()
        assert "private detail" not in notice.inner_text()
        assert tab.get_by_role("button", name="Reload panel").is_visible()
        if failure == "asset":
            failure = "ok"
            tab.get_by_role("button", name="Reload panel").click()
            tab.wait_for_selector("flicker-fox-content-v063", state="attached")
            tab.evaluate(
                "document.querySelector('flicker-fox-panel-v063').hass={connection:{},callWS:async()=>({devices:{},config:{switches:{}}})}"
            )
            tab.wait_for_selector("h1")
        tab.close()
    print(
        "Recovery passed for bundle, syntax, WebSocket and invalid configuration failures"
    )
    browser.close()
