
 //Opgave 1 kode
 function saveName() {
      const name = document.getElementById("nameInput").value;
         // din localStorage code her: gem navnet i localStorage
        localStorage.setItem("saveName", name);
        console.log(name);
        
        
      showGreeting();
    }

    function showGreeting() {
           // din localStorage code her opret en const med navn savedName som indeholder navnet fra localStorage
      const savedName = localStorage.getItem("savedName");

      if (savedName) {
        document.getElementById("greeting").textContent = `Hej, ${savedName}!`;
      }
      console.log(savedName);
    }


// function saveName() {
//   const name = document.getElementById("nameInput").value;
//   // Gem navnet i localStorage
//   localStorage.setItem("savedName", name); // samme nøgle som nedenfor
//   console.log(name);

//   showGreeting();
// }

// function showGreeting() {
//   // Hent navnet fra localStorage
//   const savedName = localStorage.getItem("savedName");

//   if (savedName) {
//     document.getElementById("greeting").textContent = `Hej, ${savedName}!`;
//   }
//   console.log(savedName);
// }


  

// Opgave 2 kode
function saveColor() {
      const color = document.getElementById("colorPicker").value;
    // din localStorage code her: gem farven i localStorage
      // localStorage.setItem("saveName", name);
      //   console.log(name);
      localStorage.setItem("saveColor", color);
      console.log(color);
      

      document.body.style.backgroundColor = color;
    }


    function loadColor() {
      // din localStorage kode her: opret en const med navn savedColor som indeholder farven fra localStorage
      const savedColor = localStorage.getItem("loadColor");

      if (savedColor) {
        document.body.style.backgroundColor = savedColor;
      }
      console.log(savedColor);
      
    };



    //--- service functions nix pille! -------------------------------------------------------------------------------------

      window.onload = loadApp;

      function loadApp() {
        showGreeting();
        loadColor();
      }



