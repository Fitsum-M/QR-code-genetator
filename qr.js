const imgbox=document.getElementById("imgbox");
const qrimg=document.getElementById("qrimg");
const qr=document.getElementById("qr");


function butt(){
  const textToEncode = qr.value;
  const encodedText = encodeURIComponent(textToEncode);
  if (textToEncode.length === 0) {
        alert("Please enter text or a URL to generate the QR code.");
        return;
  }
  const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodedText}`;
  qrimg.src = apiUrl;
  imgbox.classList.add("show-img");
}
qrInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        butt();
    }
});
