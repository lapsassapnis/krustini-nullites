let currentPlayer = "X";
let board = ["","","","","","","","",""];

function makeMove(cell,index) {

    if(board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    cell.innerHTML = currentPlayer;

    checkWinner();

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner() {

    let wins = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    for(let combo of wins) {

        let a = combo[0];
        let b = combo[1];
        let c = combo[2];

        if(board[a] &&
           board[a] === board[b] &&
           board[a] === board[c]) {

            document.getElementById("status").innerHTML =
            "Uzvarēja: " + board[a];

        }
    }
}

function restartGame() {

    board = ["","","","","","","","",""];

    let cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {
        cell.innerHTML = "";
    });

    document.getElementById("status").innerHTML = "";

    currentPlayer = "X";
}