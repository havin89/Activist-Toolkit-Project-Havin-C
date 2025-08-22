var factList = [
 "Femicide nearly doubled between 2012 and 2019, with 474 women murdered in 2019 alone, compared to 180 in 2010.",
  
 "Turkey passed Law No. 6284, which provides legal protection for women at risk of domestic violence, including restraining orders and shelter access.",
  
 "A study of femicides from 2008–2018 found nearly 52% of victims were killed by husbands, followed by ex-partners and other relatives, highlighting personal proximity in most cases.",
  
 "NGOs like Mor Çatı Foundation and We Will Stop Femicides Platform provide legal aid, public campaigns, and advocacy. They also operate hotlines and host workshops to raise awareness at local and national levels.",
  
];

var fact = document.getElementById("fact");
var myButton = document.getElementById("myButton");
var count = 0;

// Only add event listener if button exists
if (myButton) {
  myButton.addEventListener("click", displayFact);
}

function displayFact(){
  if (fact) {
    fact.innerHTML = factList[count];
    count++;
    if (count == factList.length){
      count = 0;
    }
  }
}