import { useState } from "react";
import Cell from "./Cell";
import "./Board.css";

/** Game board of Lights out.
 *
 * Properties:
 *
 * - nrows: number of rows of board
 * - ncols: number of cols of board
 * - chanceLightStartsOn: float, chance any cell is lit at start of game
 *
 * State:
 *
 * - board: array-of-arrays of true/false
 *
 *    For this board:
 *       .  .  .
 *       O  O  .     (where . is off, and O is on)
 *       .  .  .
 *
 *    This would be: [[f, f, f], [t, t, f], [f, f, f]]
 *
 *  This should render an HTML table of individual <Cell /> components.
 *
 *  This doesn't handle any clicks --- clicks are on individual cells
 *
 **/

function Board({ nrows = 5, ncols = 5, chanceLightStartsOn = 0.5 }) {
  const [board, setBoard] = useState(createBoard());

  function flipCell(y, x, boardCopy) {
    // if this coord is actually on board, flip it

    if (x >= 0 && x < ncols && y >= 0 && y < nrows) {
      boardCopy[y][x] = !boardCopy[y][x];
    }
  }

  /** create a board nrows high/ncols wide, each cell randomly lit or unlit */
  function createBoard() {
    let initialBoard = [];
    // TODO: create array-of-arrays of true/false values
    for (let y = 0; y < nrows; y++) {
      initialBoard[y] = [];
      for (let x = 0; x < ncols; x++) {
        initialBoard[y][x] = Math.random() < chanceLightStartsOn;
      }
    }

    let board = Array.from({ length: nrows }, () => Array(ncols).fill(false));

    for (let y = 0; y < nrows; y++) {
      for (let x = 0; x < ncols; x++) {
        if (initialBoard[y][x]) {
          flipCell(y, x, board);
          flipCell(y + 1, x, board);
          flipCell(y - 1, x, board);
          flipCell(y, x - 1, board);
          flipCell(y, x + 1, board);
        }
      }
    }

    return board;
  }

  function hasWon() {
    // TODO: check the board in state to determine whether the player has won.
    return board.every((row) => row.every((cell) => cell === true));
  }

  function flipCellsAround(coord) {
    setBoard((oldBoard) => {
      const [y, x] = coord.split("-").map(Number);

      // TODO: Make a (deep) copy of the oldBoard

      // TODO: in the copy, flip this cell and the cells around it

      const boardCopy = oldBoard.map((row) => row.slice());

      flipCell(y, x, boardCopy);
      flipCell(y + 1, x, boardCopy);
      flipCell(y - 1, x, boardCopy);
      flipCell(y, x - 1, boardCopy);
      flipCell(y, x + 1, boardCopy);

      // TODO: return the copy

      return boardCopy;
    });
  }
  // if the game is won, just show a winning msg & render nothing else

  // TODO

  // make table board

  const renderBoard = (
    <div className="board">
      <table>
        <tbody>
          {board.map((r, ridx) => (
            <tr key={ridx}>
              {r.map((c, cidx) => (
                <Cell
                  flipCellsAroundMe={() => flipCellsAround(`${ridx}-${cidx}`)}
                  isLit={c}
                  key={cidx}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const render = hasWon() ? <h2>You Won!</h2> : renderBoard;

  return render;
}

export default Board;
