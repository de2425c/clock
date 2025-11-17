// Global variable to track previous minute for console logging
let previousMinute = -1;

// Setup function
function setup() {
    createCanvas(windowWidth, windowHeight);
    textAlign(CENTER, CENTER);
    angleMode(DEGREES);
}

// Resize handler
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

// Draw sun icon
function drawSun(x, y, size) {
    push();
    translate(x, y);

    // Sun rays
    strokeWeight(2);
    stroke(251, 191, 36);
    for (let i = 0; i < 8; i++) {
        rotate(45);
        line(0, size * 0.8, 0, size * 1.3);
    }

    // Sun body
    noStroke();
    fill(251, 191, 36);
    circle(0, 0, size);

    // Inner glow
    fill(252, 211, 77);
    circle(0, 0, size * 0.7);

    pop();
}

// Draw moon icon
function drawMoon(x, y, size) {
    push();
    translate(x, y);

    // Moon body
    noStroke();
    fill(203, 213, 225);
    circle(0, 0, size);

    // Crescent shadow
    fill(15, 23, 42);
    circle(size * 0.3, -size * 0.1, size * 0.8);

    // Stars around moon
    fill(248, 250, 252);
    for (let i = 0; i < 5; i++) {
        let angle = random(360);
        let dist = random(size * 1.5, size * 2.5);
        let starX = cos(angle) * dist;
        let starY = sin(angle) * dist;
        let starSize = random(2, 4);
        circle(starX, starY, starSize);
    }

    pop();
}

// Draw gradient bar
function drawGradientBar(x, y, w, h, progress, c1, c2) {
    push();

    // Card background
    fill(30, 41, 59);
    stroke(51, 65, 85);
    strokeWeight(1);
    rect(x, y, w, h, 12);

    // Progress bar background
    noStroke();
    fill(51, 65, 85);
    rect(x + 10, y + h - 40, w - 20, 24, 8);

    // Progress bar fill
    let fillWidth = map(progress, 0, 1, 0, w - 20);
    for (let i = 0; i < fillWidth; i++) {
        let inter = map(i, 0, w - 20, 0, 1);
        let c = lerpColor(c1, c2, inter);
        stroke(c);
        line(x + 10 + i, y + h - 40, x + 10 + i, y + h - 16);
    }
    noStroke();

    pop();
}

// Main draw loop
function draw() {
    let hr = hour();
    let mins = minute();
    let sec = second();
    let ms = millis() % 1000;

    // Log minute changes
    if (mins !== previousMinute) {
        console.log(mins);
        previousMinute = mins;
    }

    // Dark slate background (shadcn inspired)
    background(15, 23, 42);

    // Smooth animations
    let secSmooth = sec + ms / 1000;
    let minSmooth = mins + secSmooth / 60;
    let hrSmooth = (hr % 12) + minSmooth / 60;

    // Layout constants
    let cardWidth = min(400, width * 0.4);
    let cardHeight = 120;
    let spacing = 30;
    let startY = (height - (cardHeight * 3 + spacing * 2)) / 2;
    let centerX = width / 2;

    // AM/PM Indicator (Left)
    push();
    let ampm = hr >= 12 ? 'PM' : 'AM';
    textAlign(LEFT, CENTER);
    textSize(48);

    if (ampm === 'AM') {
        fill(148, 163, 184); // Lighter for AM
    } else {
        fill(241, 245, 249); // Brighter for PM
    }

    text(ampm, width * 0.15, height / 2);

    // Time period subtitle
    textSize(16);
    fill(100, 116, 139);
    let period;
    if (hr < 6) period = "Early Morning";
    else if (hr < 12) period = "Morning";
    else if (hr < 17) period = "Afternoon";
    else if (hr < 20) period = "Evening";
    else period = "Night";
    text(period, width * 0.15, height / 2 + 35);
    pop();

    // Sun/Moon Indicator (Right)
    let isDaytime = hr >= 6 && hr < 18;
    if (isDaytime) {
        // Rotate sun based on time
        push();
        let sunRotation = frameCount * 0.5;
        translate(width * 0.85, height / 2);
        rotate(sunRotation);
        translate(-width * 0.85, -height / 2);
        drawSun(width * 0.85, height / 2, 50);
        pop();
    } else {
        drawMoon(width * 0.85, height / 2, 40);
    }

    // HOURS Card
    push();
    let hrX = centerX - cardWidth / 2;
    let hrY = startY;

    // Card shadow
    fill(0, 0, 0, 30);
    noStroke();
    rect(hrX + 4, hrY + 4, cardWidth, cardHeight, 12);

    // Hour gradient
    let hrProgress = hrSmooth / 12;
    let hrC1 = color(251, 191, 36);
    let hrC2 = color(245, 158, 11);
    drawGradientBar(hrX, hrY, cardWidth, cardHeight, hrProgress, hrC1, hrC2);

    // Label and value
    fill(226, 232, 240);
    textAlign(CENTER, CENTER);
    textSize(14);
    text("HOURS", centerX, hrY + 25);

    textSize(36);
    fill(251, 191, 36);
    let displayHr = hr % 12 || 12;
    text(nf(displayHr, 2), centerX, hrY + 55);
    pop();

    // MINUTES Card
    push();
    let minX = centerX - cardWidth / 2;
    let minY = startY + cardHeight + spacing;

    // Card shadow
    fill(0, 0, 0, 30);
    noStroke();
    rect(minX + 4, minY + 4, cardWidth, cardHeight, 12);

    // Minute gradient
    let minProgress = minSmooth / 60;
    let minC1 = color(59, 130, 246);
    let minC2 = color(147, 197, 253);
    drawGradientBar(minX, minY, cardWidth, cardHeight, minProgress, minC1, minC2);

    // Label and value
    fill(226, 232, 240);
    textAlign(CENTER, CENTER);
    textSize(14);
    text("MINUTES", centerX, minY + 25);

    textSize(36);
    fill(96, 165, 250);
    text(nf(mins, 2), centerX, minY + 55);
    pop();

    // SECONDS Card
    push();
    let secX = centerX - cardWidth / 2;
    let secY = startY + (cardHeight + spacing) * 2;

    // Card shadow
    fill(0, 0, 0, 30);
    noStroke();
    rect(secX + 4, secY + 4, cardWidth, cardHeight, 12);

    // Second gradient
    let secProgress = secSmooth / 60;
    let secC1 = color(236, 72, 153);
    let secC2 = color(251, 146, 60);
    drawGradientBar(secX, secY, cardWidth, cardHeight, secProgress, secC1, secC2);

    // Label and value
    fill(226, 232, 240);
    textAlign(CENTER, CENTER);
    textSize(14);
    text("SECONDS", centerX, secY + 25);

    textSize(36);
    fill(244, 114, 182);
    text(nf(sec, 2), centerX, secY + 55);
    pop();

    // Digital time at bottom
    push();
    fill(100, 116, 139);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(`${nf(displayHr, 2)}:${nf(mins, 2)}:${nf(sec, 2)} ${ampm}`, centerX, height - 40);
    pop();
}