const Game_Cost = 10;
const Win_Chance = 0.1;
const Win_Reward = 70;

document.getElementById("SecondTry").style.visibility = "hidden";

let balance = 100;


alert("Welcome to the Viltrume Casino!");
let question = prompt("Are you ready to Try you Luck? (yes/no)", "yes");
if (question === "yes") {
    alert("Great! You have $100 to start with. Each game costs $10.");
} else if (question === "no") {
  alert("Maybe next time! Goodbye!");
  document.getElementById("playBtn").disabled = true;
  document.getElementById("AddMoney").disabled = true;
  document.getElementById("SecondTry").style.visibility = "visible";
  document.getElementById("SecondTry").textContent =
    "Everything is disabled here, if you want to try again, you can reload our website";
}

document.getElementById("playBtn").onclick = function () {
  document.getElementById("SecondTry").style.visibility = "visible";
  if (balance < Game_Cost) {
    document.getElementById("result").textContent =
      "Insufficient balance to play.";
    return;
  }
  balance -= Game_Cost;

  const win = Math.random() < Win_Chance;
  const result = {
    outcome: win ? "Win" : "Lose",
    reward: win ? Win_Reward : 0,
  };

  balance += result.reward;
  document.getElementById("result").textContent = result.outcome;
  document.getElementById("SecondTry").textContent = "Balance: $" + balance;
  if (balance == 200) {
  alert("If you get 300$, you will win a special prize!");
}
if (balance >= 300) {
  alert("Congratulations! You have won a special prize! You will see it in 3 seconds!");
  setTimeout(() => {
    window.location.href = "https://www.youtube.com/watch?v=rx34mO7fKH8";
  }, 300);
}
};

document.getElementById("AddMoney").onclick = function () {
  let cart = prompt("Enter your card number");
  if (cart === null || cart.length < 12) {
    alert("Card number is unavailable, please try again");
    return;
  }
  let your_cash_to_add = prompt("Enter how much money to add", "100");
  balance += +your_cash_to_add;
  alert("You added $" + your_cash_to_add);
  alert(
    `You will receive a message about funds ($${your_cash_to_add}) being debited from your card`
  );
  document.getElementById("balance").textContent = "Balance: $" + balance;
};
