$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "navy"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
     toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(200,650,200,20,"pink");
createPlatform(400,570,200,20,"pink");
createPlatform(200,450,200,20,"pink"); 
createPlatform(400,340,200,20,"pink");
createPlatform(650,340,200,20,"pink");
createPlatform(900,300,20,200,"red");
createPlatform(900,500,20,200,"red");
createPlatform(1000,400,200,20,"yellow");
createPlatform(1200,300,200,20,"yellow");


    // TODO 3 - Create Collectables
    createCollectable("diamond", 200, 170, 0.5, 0.7);
    createCollectable("grace", 340, 600, 0.5, 0.7);
    createCollectable("max",800, 300, 0.5, 0.7);
    createCollectable("kennedi",1200,200,0.5,0.7);


    
    // TODO 4 - Create Cannons
createCannon("top", 300, 1900);
createCannon("top", 600, 1900);
createCannon("top", 700, 1900);
createCannon("right",370, 1900)
    
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
