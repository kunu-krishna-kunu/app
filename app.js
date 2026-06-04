function orderNow(){
    alert("Button Working");

  let name =
  document.getElementById("Name").value;
  alert(name);

  let location =
  document.getElementById("location").value;

  let qty =
  document.getElementById("qty").value;

  // Name check
  if(name.trim() == ""){

    alert("Enter Your Name");

    return;
  }

  // Location check
  if(location.trim() == ""){

    alert("Enter Your Location");

    return;
  }

  // Token
  let token =
  "FD" + Math.floor(Math.random()*9000);

  // Total
  let total = qty * 120;

  // WhatsApp Message
  let message =

  "🍛 New Order\n\n" +

  "👤 Name: " + name + "\n" +

  "📍 Location: " + location + "\n" +

  "🍽️ Quantity: " + qty + "\n" +

  "💰 Total: ₹" + total + "\n" +

  "🎫 Token: " + token;

  // Owner number
  let phone = "919124966517";

  // WhatsApp URL
  let url =

  "https://wa.me/" + phone +

  "?text=" +

  encodeURIComponent(message);

  // Open WhatsApp
  window.open(url);

  // Success status
  document.getElementById("status")
  .innerHTML =

  "✅ Order Sent | Token: " + token;

}