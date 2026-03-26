import Next from "./Next.js";
import Score from "./Score.js";
import Level from "./Level.js";
import { createMatrix } from "../helpers/Helpers";
import React, { useState, useEffect } from 'react';
import styles from "./Game.module.css";
import { emtpyPiece } from "../tetris/Piece";

export const Game = (props) => {
    const tetris = props.tetris;
    const [state, setState] = useState(props.tetris.state);
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [isDarkMode]);

    const onStateChange = (_state) => {
        setState(_state);
    };

    useEffect(() => {
        tetris.onStateChange(onStateChange);
        document.title = "Drop Blocks";
    }, [tetris]);


    let resumePauseButton;
    if (state.isStarted()) {
        if (state.isRunning()) {
            resumePauseButton =
                <button onClick={tetris.pause} className={`${styles.btn} ${styles.btnPause}`}>Pause</button>
        } else {
            resumePauseButton =
                <button onClick={tetris.resume} className={`${styles.btn} ${styles.btnNew}`}>Resume</button>
        }
    }


    const matrix = createMatrix(state.visibleMatrix(), styles);

    const nextPiece = state.nextPiece();
    const visibleNextPiece = nextPiece ? nextPiece : emtpyPiece();

    const gameOver = state.isGameOver() ?
        <div className={styles.gameOver}>
            <p>Game Over</p>
        </div>
        :
        '';

    return (
        <div className={styles.content}>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className={styles.btnThemeCorner}>
                {isDarkMode ? '☀️' : '🌙'}
            </button>
            <div className={styles.header}><span>Drop Blocks</span></div>

            <div className={styles.matrix}>
                {matrix}
                {gameOver}
            </div>
            <div className={styles.controls}>
                <div className={styles.controlsNext}>
                    <Next next={visibleNextPiece} />
                </div>
                <div className={styles.controlsScore}>
                    <Score score={state.score()} />
                </div>
                <div className={styles.controlsLevel}>
                    <Level level={state.level()}></Level>
                </div>
                <div className={styles.controlsButtons}>
                    <div className={styles.row}>
                        <button onClick={tetris.start} className={`${styles.btn} ${styles.btnNew}`}>New Game</button>
                    </div>
                    <div className={styles.row}>
                        {resumePauseButton}
                    </div>
                </div>
                <div className={styles.controlsInfo}>
                    <p className="infoText">
                        Start/Pause/Resume: Space <br />
                        Rotate: Arrow Up <br />
                        Left: Arrow Left <br />
                        Right: Arrow Right <br />
                        Soft Drop: Arrow Down <br />
                    </p>
                </div>
            </div>
        </div>
    );

}

export default Game;

