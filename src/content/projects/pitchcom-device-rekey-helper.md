---
pageTitle: PitchCom Device Rekey Helper
description: A JavaScript bookmarklet that assists in rekeying PitchCom receivers and transmitters.
order: 2
category: baseball
tags: ["tools", "javascript"]

footerTextLink:
  text: "View my other projects"
  url: "/projects"
---
[GitHub](https://github.com/ahobbe/pitchcom-device-rekey-helper)

A JavaScript bookmarklet that assists in rekeying PitchCom receivers and transmitters.

## Background
In order to prevent sign-stealing while communicating pitch calls and other signs, teams use PitchCom devices to send encrypted radio transmissions to their players, who each wear a watch attached to their glove or wrist (*PitchBand*) or an earpiece (*PitchCap*) tucked in their hat/helmet.

Teams must set a unique encryption key, written to all of their receivers and transmitters (*PitchRemotes*), in order to prevent opponents' PitchCom devices from intercepting and deciphering their signals. To create and write this key, users go through [PitchCom's website](https://support.pitchcom.com/pitchkey.html), then turn on and connect each device to their computer via a Micro-USB cable, one at a time.

## The Problem
PitchCom's tool stores generated encryption keys in the browser's memory, meaning that they are gone forever once that tab is closed or refreshed. It provides no option to save keys for future usage, or even just to view them in their entirety (only a two-digit KeyID is displayed, and that is only printed in the status/output log).

This becomes an issue when teams inevitably need to replace and/or add devices, and they do not have their existing key to write to them. Without it, staff are forced to generate a new key, then rekey and retest *every* single device in the organization, not just the new additions.

## What I Made
After inspecting the original tool's code, I found that it was a fairly basic `<script>` inlined at the bottom of the `pitchkey.html` file. I saw no reason to rewrite the entire thing, since it already got most parts right. The device connection (using the [WebHID API](https://developer.mozilla.org/en-US/docs/Web/API/WebHID_API)), key generation (using the [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)), and device-writing functions all worked perfectly fine.

To keep things simple, I opted to create a JavaScript bookmarklet to implement the features I needed. Unlike a regular bookmark that navigates to a URL, a bookmarklet stores JavaScript code, and executes it directly on whatever page is open when clicked. This allowed me to inject my code directly into the original PitchCom site, meaning I just had to add features, not rewrite or replace everything. Plus, updates to the main site were less likely to break my solution. Distributing my solution as a bookmarklet also spared me from hosting my own site, and was much less complicated than asking users to install a standalone program or browser extension.
 
As an example of how easy it is to use a bookmarklet, [drag me to your bookmarks bar](javascript:(function(){function%20addNewLine(e){const%20t=document.createElement("div");return%20t.className="d-flex%20gap-2%20flex-wrap",t.style.paddingTop="1rem",e.insertAdjacentElement("afterend",t),t}const%20shortKeyDisplay=document.getElementById("eKey"),generateButton=document.getElementById("bKeyGenerate"),writeButton=document.getElementById("bKeyWrite"),line1=shortKeyDisplay.parentElement;generateButton.classList.remove("ms-2"),writeButton.classList.remove("ms-2");const%20line2=addNewLine(line1),line3=addNewLine(line2),line4=addNewLine(line3);line2.append(generateButton),generateButton.textContent="Generate%20Key",line3.append(shortKeyDisplay),shortKeyDisplay.removeAttribute("type"),shortKeyDisplay.style.maxWidth="64px";const%20fullKeyDisplay=document.createElement("input");function%20createButton(e,t){const%20a=document.createElement("button");return%20a.id=e,a.className="btn%20btn-primary",a.textContent=t,a.disabled=!0,a}fullKeyDisplay.id="fullKey",fullKeyDisplay.className="form-control",fullKeyDisplay.style.maxWidth="320px";const%20loadButton=createButton("bKeyLoad","Load%20Key"),copyButton=createButton("bKeyCopy","Copy%20Key");line3.append(fullKeyDisplay,loadButton,copyButton),line4.append(writeButton),writeButton.textContent="Write%20Key";const%20output=document.getElementById("output");function%20addMessage(e,t){const%20a=document.createElement("span");a.textContent=e,a.style.color=t,output.append(a,document.createElement("br"))}let%20fullKey,fullKeyHex;function%20generateKey(){fullKey=handler.key,fullKeyHex=Array.from(handler.key).map(e=>e.toString(16).padStart(2,"0")).join("").toUpperCase(),fullKeyDisplay.value=fullKeyHex,addMessage(`Key%20generated,%20KeyID:%20${shortKeyDisplay.value}`,"green"),loadButton.disabled=!1,copyButton.disabled=!1}function%20isValidKey(){const%20e=fullKeyDisplay.value.trim();return!!/^[0-9a-fA-F]{16}$/.test(e)}function%20toggleButtons(){loadButton.disabled=""==fullKeyDisplay.value.trim(),copyButton.disabled=!isValidKey()}function%20loadKey(){isValidKey()?(fullKeyDisplay.value=fullKeyDisplay.value.toUpperCase(),fullKeyHex=fullKeyDisplay.value,fullKey=handler.key=new%20Uint8Array(fullKeyHex.match(/.{1,2}/g).map(e=>parseInt(e,16))),keyID=handler.crc8Java(fullKey),shortKeyDisplay.value=keyID.toString(16).padStart(2,"0").toUpperCase(),copyButton.disabled=!1,addMessage(`Key%20loaded,%20KeyID:%20${shortKeyDisplay.value}`,"green")):addMessage("Key%20invalid,%20load%20unsuccessful.%20Double%20check%20that%20the%20key%20is%20correct,%20or%20generate%20a%20new%20one.","red")}async%20function%20copyKey(){if(isValidKey())try{await%20navigator.clipboard.writeText(fullKeyDisplay.value.trim().toUpperCase()),addMessage(`Key%20copied%20to%20clipboard,%20KeyID:%20${shortKeyDisplay.value}`,"green")}catch{addMessage(`Key%20failed%20to%20copy,%20KeyID:%20${shortKeyDisplay.value}`,"red")}else%20addMessage("Key%20invalid,%20copy%20unsuccessful.%20Double%20check%20that%20the%20key%20is%20correct,%20or%20generate%20a%20new%20one.","red")}generateButton.addEventListener("click",generateKey),fullKeyDisplay.addEventListener("input",toggleButtons),loadButton.addEventListener("click",loadKey),copyButton.addEventListener("click",copyKey);})();) (or right-click to bookmark), go to [PitchCom's website](https://support.pitchcom.com/pitchkey.html), then click on the newly created bookmark. Congratulations, you have run my tool.

Under the hood, the page actually already had a field containing the two-digit KeyID checksum. For whatever reason, it is hidden and disabled, and no part of the UI makes it visible.
```html
<input id="eKey" class="form-control" type="hidden" disabled="" style="max-width:320px">
```

Unhiding this input field (and shortening it from `320px`, as it only ever contains two characters) was the starting point for my own script. From there, I added a second field for the full key, plus `Load Key` and `Copy Key` buttons. The single-line layout was now quite crowded, so I adjusted it so that the buttons and fields were logically grouped onto separate lines.

Poking around in the code revealed that the full encryption key was an 8-byte `Uint8Array` stored in `handler.key`, and that the `KeyID` could be computed from it using the `crc8Java` function. `handler.key` is what gets written to the connected device, and so I could update the key there without touching any of the writing/flashing logic.

`handler.key` looks like this:
```javascript
{
    "0": 183,
    "1": 135,
    "2": 150,
    "3": 186,
    "4": 50,
    "5": 90,
    "6": 158,
    "7": 243
}
```

Its native format is not very practical for copy/pasting, so before displaying it to the user, I converted it into a 16-character hexadecimal string, which resembles a password, and can be stored in a password manager. Here is that same array (`KeyID`: `69`), reformatted:
```
B78796BA325A9EF3
```

I added a `Copy Key` button (using the [Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API) to access the system clipboard) to allow error-free exporting, and a `Load Key` button for imports. In an attempt to catch user mistakes before anything is written to the device, the loading import process does some simple regex validation (`^[0-9a-fA-F]{16}$`), converts the hexadecimal string back into `Uint8Array` format, and calculates the `KeyID` so that it can be verified against existing devices.

## Results
This helper bookmarklet reduces adding or replacing a unit from a task involving every single one of a team's devices down to just that one (as it should be), and it is simple enough to be utilized by non-technical members of a coaching staff. Because it runs within PitchCom's site, my script requires little maintenance, and it all just works.

**The source code and complete usage instructions for this project are available on [GitHub](https://github.com/ahobbe/pitchcom-device-rekey-helper).**