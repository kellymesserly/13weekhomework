// Moving obstacles
let obstacleX = [];
let obstacleY = [];
let obstacleSize = [];
let obstacleColor = [];
let obstacleSpeedX = [];
let obstacleSpeedY = [];

// Mouse-created obstacles
let clickObstacleX = [];
let clickObstacleY = [];

// Red circle
let redX = 100;
let redY = 200;
let redSpeed = 4;

// Green circle
let greenX = 300;
let greenY = 100;
let greenSpeed = 5;

// Player
let characterX = 200;
let characterY = 350;
const characterRadius = 22.5;
const characterSpeed = 10;

// WASD keys
const w = 87;
const s = 83;
const a = 65;
const d = 68;

// Enemy
let shapeX = 30;
let shapeY = 50;
let shapeXSpeed;
let shapeYSpeed;

let won = false;

function setup()
{
    createCanvas(600, 700);

    for(let i = 0; i < 5; i++)
    {
        obstacleX.push(random(width));
        obstacleY.push(random(height));
        obstacleSize.push(random(25, 60));

        obstacleColor.push([
            random(255),
            random(255),
            random(255)
        ]);

        obstacleSpeedX.push(random(-3, 3));
        obstacleSpeedY.push(random(-3, 3));
    }

    shapeXSpeed = randomSpeed();
    shapeYSpeed = randomSpeed();
}

function draw()
{
    background(10, 70, 75);

    createBorders(10);
    createExit();

    if(!won)
    {
        characterMovement();
        moveEnemy();
        moveRedCircle();
        moveGreenCircle();
        moveObstacles();
        checkExit();
    }

    drawObstacles();
    drawClickObstacles();

    drawCharacter();
    drawEnemy();

    drawRedCircle();
    drawGreenCircle();

    displayWinMessage();
}

function randomSpeed()
{
    let speed = floor(random(1, 6));

    if(random() < 0.5)
    {
        speed *= -1;
    }

    return speed;
}

function characterMovement()
{
    let nextX = characterX;
    let nextY = characterY;

    if(keyIsDown(w))
    {
        nextY -= characterSpeed;
    }

    if(keyIsDown(s))
    {
        nextY += characterSpeed;
    }

    if(keyIsDown(a))
    {
        nextX -= characterSpeed;
    }

    if(keyIsDown(d))
    {
        nextX += characterSpeed;
    }

    nextX = max(characterRadius + 10, nextX);
    nextY = max(characterRadius + 10, nextY);

    nextY = min(height - characterRadius - 10, nextY);

    let atExit =
        nextY + characterRadius > height - 35;

    if(!atExit)
    {
        nextX = min(width - characterRadius - 10, nextX);
    }

    characterX = nextX;
    characterY = nextY;
}

function moveObstacles()
{
    for(let i = 0; i < obstacleX.length; i++)
    {
        obstacleX[i] += obstacleSpeedX[i];
        obstacleY[i] += obstacleSpeedY[i];

        if(obstacleX[i] > width)
        {
            obstacleX[i] = 0;
        }

        if(obstacleX[i] < 0)
        {
            obstacleX[i] = width;
        }

        if(obstacleY[i] > height)
        {
            obstacleY[i] = 0;
        }

        if(obstacleY[i] < 0)
        {
            obstacleY[i] = height;
        }
    }
}

function drawObstacles()
{
    for(let i = 0; i < obstacleX.length; i++)
    {
        fill(
            obstacleColor[i][0],
            obstacleColor[i][1],
            obstacleColor[i][2]
        );

        circle(
            obstacleX[i],
            obstacleY[i],
            obstacleSize[i]
        );
    }
}

function moveRedCircle()
{
    redX += redSpeed;

    if(redX > width)
    {
        redX = 0;
    }

    if(redX < 0)
    {
        redX = width;
    }
}

function moveGreenCircle()
{
    greenY += greenSpeed;

    if(greenY > height)
    {
        greenY = 0;
    }

    if(greenY < 0)
    {
        greenY = height;
    }
}

function moveEnemy()
{
    shapeX += shapeXSpeed;
    shapeY += shapeYSpeed;

    if(shapeX <= 10 || shapeX >= width - 10)
    {
        shapeXSpeed *= -1;
    }

    if(shapeY <= 10 || shapeY >= height - 10)
    {
        shapeYSpeed *= -1;
    }
}

function drawCharacter()
{
    fill(255,128,128);
    noStroke();
    circle(
        characterX,
        characterY,
        characterRadius * 2
    );
}

function drawEnemy()
{
    fill(13,145,14);
    noStroke();
    circle(shapeX, shapeY, 20);
}

function drawRedCircle()
{
    fill(255,0,0);
    noStroke();
    circle(redX, redY, 40);
}

function drawGreenCircle()
{
    fill(0,255,0);
    noStroke();
    circle(greenX, greenY, 30);
}

function mouseClicked()
{
    clickObstacleX.push(mouseX);
    clickObstacleY.push(mouseY);
}

function drawClickObstacles()
{
    for(let i = 0; i < clickObstacleX.length; i++)
    {
        fill(0,0,255);

        circle(
            clickObstacleX[i],
            clickObstacleY[i],
            50
        );
    }
}

function createBorders(thickness)
{
    fill(0);

    rect(0, 0, width, thickness);
    rect(0, 0, thickness, height);
    rect(0, height - thickness, width, thickness);

    // Exit gap
    rect(
        width - thickness,
        0,
        thickness,
        height - 35
    );
}

function createExit()
{
    fill(255);
    textSize(25);
    text("EXIT HERE!", width - 150, height - 15);
}

function checkExit()
{
    if(
        characterX >= width - 30 &&
        characterY >= height - 50
    )
    {
        won = true;
    }
}

function displayWinMessage()
{
    if(won)
    {
        fill(255);
        stroke(0);
        strokeWeight(2);

        textSize(40);
        textAlign(CENTER, CENTER);

        text(
            "YOU WIN!",
            width / 2,
            height / 2
        );

        textAlign(LEFT, BASELINE);
    }
}