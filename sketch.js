// プレイヤークラス
class Player {
    constructor(x, isPlayer1, characterType = "kirby") {
        this.x = x;
        this.y = 300;
        this.width = 30;
        this.height = 40;
        this.velocityY = 0;
        this.velocityX = 0;
        this.isPlayer1 = isPlayer1;
        this.characterType = characterType;
        this.hp = 200;
        this.maxHp = 200;
        this.isJumping = false;
        this.attackCooldown = 0;
        this.knockbackX = 0;
        this.knockbackY = 0;
        
        // キャラ固有の能力設定
        this.moveSpeed = 5;
        this.attackDamage = 10;
        this.attackCooldownMax = 15;
        this.specialCooldown = 0;
        
        // ピーチの株
        this.hasVegetable = true;
        this.vegetableThrowCooldown = 0;
        
        // ヨッシーの転がり状態
        this.isRolling = false;
        this.rollSpeed = 0;
        
        // キャラごとの設定
        this.setupCharacter();
    }
    
    setupCharacter() {
        if (this.characterType === "ganondorf") {
            this.moveSpeed = 3; // 遅い
            this.attackDamage = 20; // 高火力
            this.attackCooldownMax = 20;
        } else if (this.characterType === "link") {
            this.moveSpeed = 7; // 速い
            this.attackDamage = 10;
        } else if (this.characterType === "pikachu") {
            this.moveSpeed = 8; // 速い
            this.attackDamage = 12;
        } else if (this.characterType === "peach") {
            this.attackDamage = 8;
        } else if (this.characterType === "king") {
            this.moveSpeed = 3; // 遅い
            this.attackDamage = 18;
        } else if (this.characterType === "yoshi") {
            this.attackDamage = 10;
        } else if (this.characterType === "ryu") {
            this.attackDamage = 12;
        }
    }

    update() {
        // 移動
        this.x += this.velocityX;
        this.velocityX *= 0.9; // 摩擦

        // 重力
        this.velocityY += 0.6;
        this.y += this.velocityY;

        // ノックバック
        this.x += this.knockbackX;
        this.y += this.knockbackY;
        this.knockbackX *= 0.95;
        this.knockbackY *= 0.95;

        // 床衝突
        if (this.y + this.height > height - 20) {
            this.y = height - 20 - this.height;
            this.velocityY = 0;
            this.isJumping = false;
        }

        // 壁衝突
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > width) this.x = width - this.width;

        // クールダウン
        if (this.attackCooldown > 0) this.attackCooldown--;
    }

    moveLeft() {
        this.velocityX = -this.moveSpeed;
    }

    moveRight() {
        this.velocityX = this.moveSpeed;
    }

    jump() {
        if (!this.isJumping) {
            this.velocityY = -12;
            this.isJumping = true;
        }
    }

    attack(isAirborne = false) {
        if (this.attackCooldown <= 0) {
            this.attackCooldown = this.attackCooldownMax;
            
            // キャラクター固有の攻撃処理
            if (this.characterType === "peach" && this.hasVegetable) {
                // ピーチ：株を投げる
                return { type: "throw", character: this.characterType };
            } else if (this.characterType === "ryu" && !isAirborne) {
                // リュウ：波動拳（地上のみ）
                return { type: "beam", character: this.characterType };
            } else if (this.characterType === "pikachu" && isAirborne) {
                // ピカチュウ：空中で雷
                return { type: "lightning", character: this.characterType };
            } else if (this.characterType === "yoshi") {
                // ヨッシー：転がり攻撃
                return { type: "roll", character: this.characterType };
            } else if (this.characterType === "king") {
                // キングクルール：銃で攻撃
                return { type: "shoot", character: this.characterType };
            } else if (this.characterType === "mario") {
                // マリオ：空中でも地上でも攻撃可
                return { type: "normal", character: this.characterType };
            }
            
            // デフォルト攻撃
            return { type: "normal", character: this.characterType };
        }
        return null;
    }

    takeDamage(damage) {
        this.hp = max(0, this.hp - damage);
    }

    display() {
        let charType = this.characterType;
        
        if (charType === "kirby") {
            // カービー
            fill(255, 105, 180);
            circle(this.x + this.width / 2, this.y + this.height / 2, 45);
            fill(255, 85, 160);
            circle(this.x + this.width / 2 - 12, this.y + this.height / 2 + 20, 8);
            circle(this.x + this.width / 2 + 12, this.y + this.height / 2 + 20, 8);
            circle(this.x + this.width / 2 - 20, this.y + this.height / 2 - 5, 7);
            circle(this.x + this.width / 2 + 20, this.y + this.height / 2 - 5, 7);
            fill(255, 150, 180, 150);
            circle(this.x + this.width / 2 - 15, this.y + this.height / 2 + 3, 8);
            circle(this.x + this.width / 2 + 15, this.y + this.height / 2 + 3, 8);
            fill(255);
            circle(this.x + this.width / 2 - 10, this.y + this.height / 2 - 8, 7);
            circle(this.x + this.width / 2 + 10, this.y + this.height / 2 - 8, 7);
            fill(0, 100, 200);
            circle(this.x + this.width / 2 - 10, this.y + this.height / 2 - 8, 4);
            circle(this.x + this.width / 2 + 10, this.y + this.height / 2 - 8, 4);
        } else if (charType === "ganondorf") {
            // ガノンドルフ
            fill(80, 20, 120, 150);
            triangle(this.x - 10, this.y + 10, this.x - 25, this.y + 40, this.x + 5, this.y + 40);
            triangle(this.x + 30, this.y + 10, this.x + 45, this.y + 40, this.x + 25, this.y + 40);
            fill(138, 43, 226);
            rect(this.x - 2, this.y + 5, this.width + 4, this.height - 10);
            fill(120, 30, 200);
            rect(this.x - 15, this.y + 8, 13, this.height - 15);
            rect(this.x + this.width + 2, this.y + 8, 13, this.height - 15);
            fill(160, 90, 200);
            circle(this.x - 9, this.y + this.height - 8, 6);
            circle(this.x + this.width + 8, this.y + this.height - 8, 6);
            fill(138, 43, 226);
            rect(this.x - 5, this.y - 12, this.width + 10, 15);
            fill(255);
            circle(this.x + 6, this.y - 2, 6);
            circle(this.x + 20, this.y - 2, 6);
            fill(255, 0, 0);
            circle(this.x + 6, this.y - 2, 3);
            circle(this.x + 20, this.y - 2, 3);
        } else if (charType === "mario") {
            // マリオ（赤い帽子、髭）
            fill(255, 0, 0); // 赤
            circle(this.x + this.width / 2, this.y + this.height / 2 - 5, 18);
            fill(255, 200, 100); // 肌色
            circle(this.x + this.width / 2, this.y + this.height / 2 + 10, 22);
            fill(200, 100, 50); // 茶色
            arc(this.x + this.width / 2, this.y + this.height / 2 + 15, 12, 6, 0, PI);
            fill(0);
            circle(this.x + this.width / 2 - 7, this.y + this.height / 2 + 3, 3);
            circle(this.x + this.width / 2 + 7, this.y + this.height / 2 + 3, 3);
        } else if (charType === "peach") {
            // ピーチ（ピンク、王冠）
            fill(255, 200, 220);
            circle(this.x + this.width / 2, this.y + this.height / 2, 30);
            fill(255, 180, 100); // 金色
            triangle(this.x + this.width / 2 - 12, this.y + this.height / 2 - 15, 
                     this.x + this.width / 2, this.y + this.height / 2 - 30,
                     this.x + this.width / 2 + 12, this.y + this.height / 2 - 15);
            fill(255, 100, 150);
            circle(this.x + this.width / 2 - 10, this.y + this.height / 2, 8);
            circle(this.x + this.width / 2 + 10, this.y + this.height / 2, 8);
            
            // 株を手に持つ
            if (this.hasVegetable) {
                fill(200, 100, 50);
                circle(this.x + this.width / 2 + 15, this.y + this.height / 2 + 5, 7);
            }
        } else if (charType === "link") {
            // リンク（緑、帽子）
            fill(100, 180, 100); // 緑
            circle(this.x + this.width / 2, this.y + this.height / 2, 28);
            fill(100, 150, 80); // 濃い緑
            triangle(this.x + this.width / 2 - 10, this.y + this.height / 2 - 10,
                     this.x + this.width / 2, this.y + this.height / 2 - 25,
                     this.x + this.width / 2 + 10, this.y + this.height / 2 - 10);
            fill(255, 200, 100);
            circle(this.x + this.width / 2 - 8, this.y + this.height / 2 + 3, 4);
            circle(this.x + this.width / 2 + 8, this.y + this.height / 2 + 3, 4);
        } else if (charType === "donkey") {
            // ドンキーコング（茶色、大きい）
            fill(139, 69, 19); // 茶色
            circle(this.x + this.width / 2, this.y + this.height / 2, 35);
            fill(100, 50, 0);
            circle(this.x + this.width / 2 - 15, this.y + this.height / 2 - 10, 8);
            circle(this.x + this.width / 2 + 15, this.y + this.height / 2 - 10, 8);
            fill(0);
            circle(this.x + this.width / 2 - 8, this.y + this.height / 2 - 8, 3);
            circle(this.x + this.width / 2 + 8, this.y + this.height / 2 - 8, 3);
        } else if (charType === "yoshi") {
            // ヨッシー（緑、卵形）
            fill(100, 200, 100); // 緑
            ellipse(this.x + this.width / 2, this.y + this.height / 2, 35, 45);
            fill(200, 100, 0);
            circle(this.x + this.width / 2 + 15, this.y + this.height / 2 - 10, 12);
            fill(255);
            circle(this.x + this.width / 2 + 17, this.y + this.height / 2 - 12, 5);
            fill(0);
            circle(this.x + this.width / 2 + 18, this.y + this.height / 2 - 12, 2);
        } else if (charType === "pikachu") {
            // ピカチュウ（黄色、耳）
            fill(255, 220, 0); // 黄色
            circle(this.x + this.width / 2, this.y + this.height / 2, 32);
            fill(255, 180, 0);
            triangle(this.x + this.width / 2 - 12, this.y + this.height / 2 - 20,
                     this.x + this.width / 2 - 8, this.y + this.height / 2 - 35,
                     this.x + this.width / 2 - 4, this.y + this.height / 2 - 18);
            triangle(this.x + this.width / 2 + 12, this.y + this.height / 2 - 20,
                     this.x + this.width / 2 + 8, this.y + this.height / 2 - 35,
                     this.x + this.width / 2 + 4, this.y + this.height / 2 - 18);
            fill(0);
            circle(this.x + this.width / 2 - 8, this.y + this.height / 2 - 5, 3);
            circle(this.x + this.width / 2 + 8, this.y + this.height / 2 - 5, 3);
        } else if (charType === "ryu") {
            // リュウ（肌色、道着風）
            fill(200, 120, 80); // 肌色
            circle(this.x + this.width / 2, this.y + this.height / 2 - 8, 18);
            fill(200, 0, 0); // 赤い道着
            rect(this.x + this.width / 2 - 20, this.y + this.height / 2 + 10, 40, 28);
            fill(255);
            rect(this.x + this.width / 2 - 18, this.y + this.height / 2 + 12, 36, 4);
        } else if (charType === "king") {
            // キングクルール（茶色、王冠風）
            fill(100, 80, 50); // 茶色
            rect(this.x - 5, this.y + this.height / 2 - 15, this.width + 10, 40);
            fill(200, 180, 0); // 金色
            circle(this.x + this.width / 2 - 12, this.y + this.height / 2 - 20, 8);
            circle(this.x + this.width / 2, this.y + this.height / 2 - 25, 10);
            circle(this.x + this.width / 2 + 12, this.y + this.height / 2 - 20, 8);
            fill(255, 100, 0);
            circle(this.x + this.width / 2 - 8, this.y + this.height / 2 + 5, 3);
            circle(this.x + this.width / 2 + 8, this.y + this.height / 2 + 5, 3);
        }

        // HP表示
        fill(0);
        textSize(12);
        text(this.hp.toFixed(0), this.x, this.y - 20);
    }
}

// 攻撃エフェクト
let attacks = [];
let projectiles = [];
let beams = [];
let lightnings = [];

class Attack {
    constructor(x, y, isPlayer1, direction) {
        this.x = x;
        this.y = y;
        this.radius = 20;
        this.isPlayer1 = isPlayer1;
        this.direction = direction;
        this.lifetime = 10;
    }

    update() {
        this.lifetime--;
        this.x += this.direction * 3;
    }

    display() {
        let alpha = (this.lifetime / 10) * 200;
        fill(255, 200, 0, alpha);
        circle(this.x, this.y, this.radius);
    }

    isActive() {
        return this.lifetime > 0;
    }
}

// ピーチの株、キングクルールの弾など
class Projectile {
    constructor(x, y, isPlayer1, direction, type = "vegetable") {
        this.x = x;
        this.y = y;
        this.velocityX = direction * 4;
        this.velocityY = -2;
        this.isPlayer1 = isPlayer1;
        this.type = type;
        this.lifetime = 180;
        this.damage = 15;
    }

    update() {
        this.velocityY += 0.4; // 重力
        this.x += this.velocityX;
        this.y += this.velocityY;
        this.lifetime--;
    }

    display() {
        if (this.type === "vegetable") {
            fill(200, 100, 50);
            circle(this.x, this.y, 8);
        } else if (this.type === "bullet") {
            fill(50, 50, 50);
            circle(this.x, this.y, 6);
        }
    }

    isActive() {
        return this.lifetime > 0 && this.y < height;
    }
}

// リュウの波動拳
class Beam {
    constructor(x, y, isPlayer1, direction) {
        this.x = x;
        this.y = y;
        this.velocityX = direction * 6;
        this.isPlayer1 = isPlayer1;
        this.lifetime = 100;
        this.damage = 25;
        this.width = 15;
        this.height = 10;
    }

    update() {
        this.x += this.velocityX;
        this.lifetime--;
    }

    display() {
        fill(100, 150, 255);
        rect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);
        fill(150, 200, 255);
        circle(this.x, this.y, 8);
    }

    isActive() {
        return this.lifetime > 0 && this.x > -50 && this.x < width + 50;
    }
}

// ピカチュウの雷
class Lightning {
    constructor(x, y, isPlayer1) {
        this.x = x;
        this.y = y;
        this.isPlayer1 = isPlayer1;
        this.lifetime = 15;
        this.damage = 18;
        this.radius = 20;
    }

    update() {
        this.lifetime--;
    }

    display() {
        let alpha = (this.lifetime / 15) * 200;
        fill(255, 255, 0, alpha);
        circle(this.x, this.y, this.radius);
        
        // 雷の線
        stroke(255, 255, 0, alpha);
        strokeWeight(2);
        for (let i = 0; i < 3; i++) {
            let angle = TWO_PI / 3 * i;
            let bx = this.x + cos(angle) * this.radius;
            let by = this.y + sin(angle) * this.radius + 30;
            line(this.x, this.y, bx, by);
        }
        noStroke();
    }

    isActive() {
        return this.lifetime > 0;
    }
}

// グローバル変数
let player1, player2;
let gameState = 'charSelect'; // 'charSelect', 'playing', 'gameOver'
let winner = null;
let charSelectState = 'p1'; // 'p1' or 'p2'
let player1Char = 'kirby';
let player2Char = 'ganondorf';

// キャラクター一覧
const characters = [
    { id: 'kirby', name: 'カービー', color: [255, 105, 180] },
    { id: 'ganondorf', name: 'ガノンドルフ', color: [138, 43, 226] },
    { id: 'mario', name: 'マリオ', color: [255, 0, 0] },
    { id: 'peach', name: 'ピーチ', color: [255, 180, 200] },
    { id: 'link', name: 'リンク', color: [100, 180, 100] },
    { id: 'donkey', name: 'ドンキーコング', color: [139, 69, 19] },
    { id: 'yoshi', name: 'ヨッシー', color: [100, 200, 100] },
    { id: 'pikachu', name: 'ピカチュウ', color: [255, 220, 0] },
    { id: 'ryu', name: 'リュウ', color: [200, 100, 50] },
    { id: 'king', name: 'キングクルール', color: [100, 80, 50] }
];

let p1CharIndex = 0;
let p2CharIndex = 1;

function setup() {
    createCanvas(800, 500);
}

function draw() {
    // 背景グラデーション（スマブラっぽく）
    for (let i = 0; i < height; i++) {
        let inter = map(i, 0, height, 0, 1);
        let c = lerpColor(color(100, 50, 200), color(150, 100, 255), inter);
        stroke(c);
        line(0, i, width, i);
    }
    noStroke();

    // 背景装飾（星）
    fill(255, 255, 255, 100);
    for (let i = 0; i < 20; i++) {
        let x = (i * 40 + frameCount * 0.5) % width;
        let y = 50 + (i * 25) % 150;
        circle(x, y, 3);
    }

    if (gameState === 'charSelect') {
        drawCharSelect();
        return;
    }

    // ステージ描画（豪華版）
    // ステージの影
    fill(0, 0, 0, 50);
    rect(50, height - 25, width - 100, 30);
    
    // ステージ本体
    fill(200, 100, 50); // 濃い茶色
    rect(50, height - 20, width - 100, 20);
    
    // ステージの装飾線
    stroke(255, 200, 100);
    strokeWeight(2);
    line(50, height - 20, width - 50, height - 20);
    
    // ステージの光の効果
    noStroke();
    fill(255, 255, 100, 80);
    rect(60, height - 18, width - 120, 3);

    if (gameState === 'playing') {
        // 入力処理
        if (keyIsDown(65)) { // A キー
            player1.moveLeft();
        }
        if (keyIsDown(68)) { // D キー
            player1.moveRight();
        }
        if (keyIsDown(87) && keys['W']) { // W キー
            player1.jump();
            keys['W'] = false;
        }

        if (keyIsDown(LEFT_ARROW)) {
            player2.moveLeft();
        }
        if (keyIsDown(RIGHT_ARROW)) {
            player2.moveRight();
        }
        if (keyIsDown(UP_ARROW) && keys['UP']) {
            player2.jump();
            keys['UP'] = false;
        }

        // 更新
        player1.update();
        player2.update();

        // 攻撃処理
        if (keyIsDown(83) && keys['S']) { // S キー
            let attackResult = player1.attack(player1.isJumping);
            if (attackResult) {
                let direction = player1.velocityX < 0 ? -1 : 1;
                if (attackResult.type === "throw") {
                    projectiles.push(new Projectile(player1.x + player1.width / 2 + direction * 10, player1.y, true, direction, "vegetable"));
                    player1.hasVegetable = false;
                } else if (attackResult.type === "beam") {
                    beams.push(new Beam(player1.x + player1.width / 2 + direction * 15, player1.y + player1.height / 2, true, direction));
                } else if (attackResult.type === "lightning") {
                    lightnings.push(new Lightning(player1.x + player1.width / 2, player1.y + player1.height + 15, true));
                } else if (attackResult.type === "shoot") {
                    projectiles.push(new Projectile(player1.x + player1.width / 2 + direction * 10, player1.y + player1.height / 2, true, direction, "bullet"));
                } else {
                    attacks.push(new Attack(player1.x + player1.width / 2, player1.y + player1.height / 2, true, direction));
                }
            }
            keys['S'] = false;
        }

        if (keyIsDown(DOWN_ARROW) && keys['DOWN']) {
            let attackResult = player2.attack(player2.isJumping);
            if (attackResult) {
                let direction = player2.velocityX < 0 ? -1 : 1;
                if (attackResult.type === "throw") {
                    projectiles.push(new Projectile(player2.x + player2.width / 2 + direction * 10, player2.y, false, direction, "vegetable"));
                    player2.hasVegetable = false;
                } else if (attackResult.type === "beam") {
                    beams.push(new Beam(player2.x + player2.width / 2 + direction * 15, player2.y + player2.height / 2, false, direction));
                } else if (attackResult.type === "lightning") {
                    lightnings.push(new Lightning(player2.x + player2.width / 2, player2.y + player2.height + 15, false));
                } else if (attackResult.type === "shoot") {
                    projectiles.push(new Projectile(player2.x + player2.width / 2 + direction * 10, player2.y + player2.height / 2, false, direction, "bullet"));
                } else {
                    attacks.push(new Attack(player2.x + player2.width / 2, player2.y + player2.height / 2, false, direction));
                }
            }
            keys['DOWN'] = false;
        }

        // 通常攻撃の更新と衝突判定
        for (let i = attacks.length - 1; i >= 0; i--) {
            attacks[i].update();

            // Player1の攻撃がPlayer2に当たったか
            if (attacks[i].isPlayer1) {
                if (dist(attacks[i].x, attacks[i].y, player2.x + player2.width / 2, player2.y + player2.height / 2) < attacks[i].radius + 15) {
                    player2.takeDamage(player1.attackDamage);
                    player2.knockbackX = 8 * attacks[i].direction;
                    player2.knockbackY = -5;
                }
            } else {
                // Player2の攻撃がPlayer1に当たったか
                if (dist(attacks[i].x, attacks[i].y, player1.x + player1.width / 2, player1.y + player1.height / 2) < attacks[i].radius + 15) {
                    player1.takeDamage(player2.attackDamage);
                    player1.knockbackX = 8 * attacks[i].direction;
                    player1.knockbackY = -5;
                }
            }

            if (!attacks[i].isActive()) {
                attacks.splice(i, 1);
            }
        }

        // プロジェクタイル（投擲物）の更新と衝突判定
        for (let i = projectiles.length - 1; i >= 0; i--) {
            projectiles[i].update();

            if (projectiles[i].isPlayer1) {
                if (dist(projectiles[i].x, projectiles[i].y, player2.x + player2.width / 2, player2.y + player2.height / 2) < 15) {
                    player2.takeDamage(projectiles[i].damage);
                    player2.knockbackX = 6;
                    player2.knockbackY = -3;
                    projectiles.splice(i, 1);
                    // ピーチ：投げた株を復活させる
                    if (player1.characterType === "peach") {
                        player1.hasVegetable = true;
                    }
                    continue;
                }
            } else {
                if (dist(projectiles[i].x, projectiles[i].y, player1.x + player1.width / 2, player1.y + player1.height / 2) < 15) {
                    player1.takeDamage(projectiles[i].damage);
                    player1.knockbackX = -6;
                    player1.knockbackY = -3;
                    projectiles.splice(i, 1);
                    // ピーチ：投げた株を復活させる
                    if (player2.characterType === "peach") {
                        player2.hasVegetable = true;
                    }
                    continue;
                }
            }

            if (!projectiles[i].isActive()) {
                projectiles.splice(i, 1);
            }
        }

        // ビーム（波動拳）の更新と衝突判定
        for (let i = beams.length - 1; i >= 0; i--) {
            beams[i].update();

            if (beams[i].isPlayer1) {
                if (dist(beams[i].x, beams[i].y, player2.x + player2.width / 2, player2.y + player2.height / 2) < 20) {
                    player2.takeDamage(beams[i].damage);
                    player2.knockbackX = 10;
                    player2.knockbackY = -5;
                    beams.splice(i, 1);
                    continue;
                }
            } else {
                if (dist(beams[i].x, beams[i].y, player1.x + player1.width / 2, player1.y + player1.height / 2) < 20) {
                    player1.takeDamage(beams[i].damage);
                    player1.knockbackX = -10;
                    player1.knockbackY = -5;
                    beams.splice(i, 1);
                    continue;
                }
            }

            if (!beams[i].isActive()) {
                beams.splice(i, 1);
            }
        }

        // 雷（ピカチュウ）の更新と衝突判定
        for (let i = lightnings.length - 1; i >= 0; i--) {
            lightnings[i].update();

            if (lightnings[i].isPlayer1) {
                if (dist(lightnings[i].x, lightnings[i].y, player2.x + player2.width / 2, player2.y + player2.height / 2) < lightnings[i].radius + 15) {
                    player2.takeDamage(lightnings[i].damage);
                    player2.knockbackX = 5;
                    player2.knockbackY = -8;
                }
            } else {
                if (dist(lightnings[i].x, lightnings[i].y, player1.x + player1.width / 2, player1.y + player1.height / 2) < lightnings[i].radius + 15) {
                    player1.takeDamage(lightnings[i].damage);
                    player1.knockbackX = -5;
                    player1.knockbackY = -8;
                }
            }

            if (!lightnings[i].isActive()) {
                lightnings.splice(i, 1);
            }
        }

        // ゲームオーバー判定
        if (player1.hp <= 0 || player2.hp <= 0) {
            gameState = 'gameOver';
            let p1CharObj = characters.find(c => c.id === player1.characterType);
            let p2CharObj = characters.find(c => c.id === player2.characterType);
            let p1CharName = p1CharObj ? p1CharObj.name : "プレイヤー1";
            let p2CharName = p2CharObj ? p2CharObj.name : "プレイヤー2";
            winner = player1.hp > 0 ? p1CharName : p2CharName;
        }
    } else {
        // ゲームオーバー画面
        fill(0);
        textAlign(CENTER, CENTER);
        textSize(48);
        text('ゲーム終了', width / 2, height / 2 - 50);
        textSize(32);
        text(winner + ' の勝利！', width / 2, height / 2 + 20);
        textSize(20);
        text('クリックでリスタート', width / 2, height / 2 + 80);
    }

    // 攻撃表示
    for (let attack of attacks) {
        attack.display();
    }
    
    // プロジェクタイル表示
    for (let proj of projectiles) {
        proj.display();
    }
    
    // ビーム表示
    for (let beam of beams) {
        beam.display();
    }
    
    // 雷表示
    for (let lightning of lightnings) {
        lightning.display();
    }

    // プレイヤー表示
    player1.display();
    player2.display();

    // 操作説明
    fill(0);
    textAlign(LEFT);
    textSize(14);
    text('カービー: A/D移動 W跳ぶ S攻撃', 10, 20);
    text('ガノンドルフ: ←→移動 ↑跳ぶ ↓攻撃', 10, 40);
}

// グローバルキー状態
let keys = { 'W': false, 'S': false, 'UP': false, 'DOWN': false };

function keyPressed() {
    // キャラクター選択画面での操作
    if (gameState === 'charSelect') {
        if (keyCode === LEFT_ARROW) {
            if (charSelectState === 'p1') {
                p1CharIndex = (p1CharIndex - 1 + characters.length) % characters.length;
                player1Char = characters[p1CharIndex].id;
            } else {
                p2CharIndex = (p2CharIndex - 1 + characters.length) % characters.length;
                player2Char = characters[p2CharIndex].id;
            }
        }
        if (keyCode === RIGHT_ARROW) {
            if (charSelectState === 'p1') {
                p1CharIndex = (p1CharIndex + 1) % characters.length;
                player1Char = characters[p1CharIndex].id;
            } else {
                p2CharIndex = (p2CharIndex + 1) % characters.length;
                player2Char = characters[p2CharIndex].id;
            }
        }
        if (keyCode === UP_ARROW) {
            charSelectState = 'p1';
        }
        if (keyCode === DOWN_ARROW) {
            charSelectState = 'p2';
        }
        if (keyCode === ENTER || key === '\n') {
            // ゲーム開始
            player1 = new Player(100, true, player1Char);
            player2 = new Player(700, false, player2Char);
            gameState = 'playing';
            attacks = [];
            projectiles = [];
            beams = [];
            lightnings = [];
        }
        return; // charSelect中はゲーム操作を無視
    }

    // ゲーム中の操作
    if (key === 'W' || key === 'w') keys['W'] = true;
    if (key === 'S' || key === 's') keys['S'] = true;
    if (keyCode === UP_ARROW) keys['UP'] = true;
    if (keyCode === DOWN_ARROW) keys['DOWN'] = true;
}

function keyReleased() {
    if (key === 'W' || key === 'w') keys['W'] = false;
    if (key === 'S' || key === 's') keys['S'] = false;
    if (keyCode === UP_ARROW) keys['UP'] = false;
    if (keyCode === DOWN_ARROW) keys['DOWN'] = false;
}

function mousePressed() {
    if (gameState === 'gameOver') {
        gameState = 'charSelect';
        charSelectState = 'p1';
        p1CharIndex = 0;
        p2CharIndex = 1;
        player1Char = characters[0].id;
        player2Char = characters[1].id;
        attacks = [];
        projectiles = [];
        beams = [];
        lightnings = [];
    }
}

function drawCharSelect() {
    // ステージ描画
    fill(200, 100, 50); // 濃い茶色
    rect(50, height - 20, width - 100, 20);
    
    // タイトル
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(48);
    text('キャラクター選択', width / 2, 40);
    
    // プレイヤー1
    let p1X = 150;
    let p1Y = 150;
    fill(charSelectState === 'p1' ? 255 : 150);
    textSize(24);
    text('プレイヤー1', p1X, p1Y - 40);
    
    // キャラクター表示エリア
    fill(charSelectState === 'p1' ? 200 : 100);
    rect(p1X - 60, p1Y, 120, 140);
    
    // 選択中のキャラクター表示
    let p1Char = characters[p1CharIndex];
    fill(p1Char.color[0], p1Char.color[1], p1Char.color[2]);
    circle(p1X, p1Y + 50, 50);
    fill(charSelectState === 'p1' ? 255 : 0);
    textSize(16);
    text(p1Char.name, p1X, p1Y + 110);
    
    // ← →
    fill(255);
    textSize(20);
    text('←', p1X - 75, p1Y + 50);
    text('→', p1X + 75, p1Y + 50);
    
    // プレイヤー2
    let p2X = width - 150;
    let p2Y = 150;
    fill(charSelectState === 'p2' ? 255 : 150);
    textSize(24);
    text('プレイヤー2', p2X, p2Y - 40);
    
    // キャラクター表示エリア
    fill(charSelectState === 'p2' ? 200 : 100);
    rect(p2X - 60, p2Y, 120, 140);
    
    // 選択中のキャラクター表示
    let p2Char = characters[p2CharIndex];
    fill(p2Char.color[0], p2Char.color[1], p2Char.color[2]);
    circle(p2X, p2Y + 50, 50);
    fill(charSelectState === 'p2' ? 255 : 0);
    textSize(16);
    text(p2Char.name, p2X, p2Y + 110);
    
    // ← →
    fill(255);
    textSize(20);
    text('←', p2X - 75, p2Y + 50);
    text('→', p2X + 75, p2Y + 50);
    
    // 全キャラクター一覧（下部）
    fill(255);
    textSize(14);
    textAlign(LEFT);
    text('全キャラクター:', 50, 320);
    
    let charSize = 30;
    let charSpacing = 35;
    let charsPerRow = 5;
    let startX = 50;
    let startY = 340;
    
    for (let i = 0; i < characters.length; i++) {
        let row = floor(i / charsPerRow);
        let col = i % charsPerRow;
        let charX = startX + col * charSpacing;
        let charY = startY + row * charSpacing;
        
        let char = characters[i];
        
        // キャラクター円
        fill(char.color[0], char.color[1], char.color[2]);
        circle(charX, charY, charSize);
        
        // 番号
        fill(255);
        textSize(10);
        textAlign(CENTER, CENTER);
        text((i + 1), charX, charY);
    }
    
    // 操作説明
    fill(255);
    textSize(14);
    textAlign(CENTER);
    text('↑↓ で選択切り替え、←→ でキャラ変更、ENTER でゲーム開始', width / 2, height - 50);
}