// import { BuildFromSelection, Selected, Builder } from "./background/Selection"
import { Selected } from "../background/Selected"
import { Storage } from "../background/Storage"
import Highlighter from "../background/Highlighter"
import { Highlight, HighlightDTO } from "../background/Highlight"
import Template from "../assets/controls.txt.html"
import ControlsStyles from "../assets/controls-styles.txt.css";
import HighlightStyles from "../assets/highlights.txt.css";

class ContentScript {
    private static isRunning = false;
    public static async onLoad() {
        console.log("Highlighted")
        //init a new hihglighter
        const hlr = new Highlighter(document.body, { color: "#ff00c850" });
        //add styles
        document.querySelector("head")?.insertAdjacentHTML("beforeend", `<style id="floating-highlighter-styles">${ControlsStyles}</style>`);
        document.querySelector("head")?.insertAdjacentHTML("beforeend", `<style id="highlights-styles">${HighlightStyles}</style>`);
        //add styles
        document.body.insertAdjacentHTML("beforeend", Template);

        const floatingControls = document.querySelector(".floating-bar") as HTMLElement;

        const keys = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6"];

        floatingControls.addEventListener("change", (e: Event) => {
            let control = (e.target as HTMLInputElement);

            if (control.matches(".control-click")) {
                console.log(control.value);
                hlr.setColor(control.value);
            }


            if (control.matches("#power")) {
                control.checked ? hlr.run() : hlr.stop();
                control.checked ?
                    floatingControls.querySelectorAll(".control-label").forEach(label => label.classList.remove("inactive")) :
                    floatingControls.querySelectorAll(".control-label").forEach(label => label.classList.add("inactive"));
                control.checked ?
                    floatingControls.querySelectorAll(".control-input").forEach(input => (input as HTMLInputElement).disabled = false) :
                    floatingControls.querySelectorAll(".control-input").forEach(input => (input as HTMLInputElement).disabled = true);
                control.checked ? hlr.showHighlights() : hlr.hideHighlights();
                hlr.stopEraser();
            }
            if (control.matches("#eraser")) {
                control.checked ? hlr.runEraser() : hlr.stopEraser();
            }
            if (control.matches("#watch")) {
                control.checked ? hlr.showHighlights() : hlr.hideHighlights();
            }
        });

        document.querySelectorAll("input, textarea").forEach(input => input.addEventListener("mouseup", (e: Event) => e.stopPropagation()))

        document.addEventListener("keydown", e => {
            if (keys.includes(e.code)) {
                document.getElementById(e.code)!.click();
            }
        })

        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            console.log("Respuesta del Background:", request)
            if (request.action === "run" && request.state) {
                hlr.run();
                hlr.showHighlights();
                floatingControls.classList.add("show-floating-bar");
            }
            if (request.action === "run" && !request.state) {
                floatingControls.classList.remove("show-floating-bar");
                hlr.stop();
                hlr.hideHighlights();
            }
            // if (request.action === "get_state") {
            //     let result = document.querySelector(".floating-bar");
            //     sendResponse({
            //         result: {
            //             isRunning: result !== null ? true : false,
            //             message: "Resolved request"
            //         }
            //     });
            // }
            sendResponse({ result: { req: request, message: "Resolved request" } });
            return true;
        });

        hlr.initHighlights();
        hlr.hideHighlights();
        hlr.run();
        hlr.showHighlights();
        floatingControls.classList.add("show-floating-bar");
    }

    public static setIsRunning(state: boolean) {
        ContentScript.isRunning = state;
    }

    public static getIsRunning(): boolean {
        return this.isRunning;
    }
}





ContentScript.onLoad();


