import Cell from "./Cell";

const GRID_SIZE = 20;

function Grid({ grid, onCellClick }) {
    return (
        <div
            className="grid"
            style={{
                gridTemplateColumns: `repeat(${GRID_SIZE}, 25px)`,
                marginBottom: "2rem",
            }}
        >
            {grid.map((cell, index) => (
                <Cell
                    key={index}
                    cell={cell}
                    index={index}
                    onClick={onCellClick}
                />
            ))}
        </div>
    );
}

export default Grid;
