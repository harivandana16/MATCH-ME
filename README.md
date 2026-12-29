# MATCH-ME
A fun, responsive two-team memory card matching game built with HTML, CSS, and JavaScript. Flip cards, track live scores, get bonus turns on matches, and compete to win!
# 🧠 Team Memory Match

A fun, responsive **2-Team Memory Card Matching Game** built using HTML, CSS, and vanilla JavaScript. Two teams take turns flipping fruit cards to find matching pairs, earn points, and claim victory!

## ✨ Features

* **Two-Team Multiplayer:** Play head-to-head with **Team 1** (🔵) and **Team 2** (🔴).
* **Turn-Based Gameplay:** If a team finds a matching pair, they earn a point and keep their turn; otherwise, the turn automatically switches to the other team[cite: 9, 10].
* **Smooth 3D Card Flip Animation:** Clean CSS 3D flip effects for revealing and hiding cards[cite: 9, 11].
* **Active Team Indicator:** Highlights the current team's scoreboard box with a gold border and scale effect[cite: 9, 11].
* **Live Score & Result Tracking:** Updates scores in real time and displays the winner or draw message once all 8 pairs are matched[cite: 9, 10].
* **Responsive Design:** Works smoothly on both desktop and mobile screens[cite: 9, 11].
* **Restart Option:** Reset the game anytime with a shuffled board and zeroed scores[cite: 9, 10].

## 🎮 How to Play

1. **Team 1** starts the game[cite: 9, 10].
2. Click any two face-down (`?`) cards to flip them over[cite: 9, 10].
3. If the two symbols match:
   * The cards stay open[cite: 9, 10].
   * The active team gets **+1 point**[cite: 9, 10].
   * The same team gets another turn[cite: 10].
4. If they do not match:
   * The cards flip back after 1 second[cite: 9, 10].
   * The turn switches to the other team[cite: 9, 10].
5. Once all **8 pairs** (16 cards) are matched, the team with the highest score wins[cite: 9, 10].

## 🛠️ Technologies Used

* **HTML5** – Game structure and layout[cite: 9]
* **CSS3** – Styling, Flexbox, CSS Grid, 3D card flip transitions, and mobile responsiveness[cite: 11]
* **JavaScript (Vanilla)** – Card shuffling, game logic, turn switching, score tracking, and DOM updates[cite: 10]

## 📁 Project Structure

```text
team-memory-match/
├── index.html
├── style.css
└── script.js
