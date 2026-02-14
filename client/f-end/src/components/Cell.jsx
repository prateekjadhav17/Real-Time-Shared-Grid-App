function Cell({ cell, index, onClick }) {
    return (
        <div
            className="cell"
            style={{
                backgroundColor: cell?.color || "white",
            }}
            onClick={() => onClick(index)}
        />
    );
}

export default Cell;
