const container = 
document.querySelector("div");
const image = 
document.querySelector("img");
const title = 
document.querySelector("h1");
const description = 
document.querySelector("p");

image.src =
"https://pics.craiyon.com/2024-09-23/rX-5aUziSUq0SNv4XIDkMQ.webp";

title.textContent = "Mona Lisa";

description.textContent = "The Mona Lisa is one of the wrold's most famous paintings, created by Leonardo da Vinci during the renaissance. It is admired for its mysterious smile and incredible details. Today, it is displayed in the Louvre Museum in Paris.";

container.style.backgroundColor =
"#222";
container.style.color = "white";
container.style.padding = "20px";
container.style.width = "300px";
container.style.margin = "40px auto";
container.style.textAlign = "center";
container.style.borderRadius = "15px";
container.style.fontFamily = "Arial";

image.style.width = "200px";
image.style.borderradius = "10px";

title.style.marginTop = "15px";
title.style.fontSize = "30px";

description.style.fonSize = "16px";
description.style.lineHeight = "1.5";