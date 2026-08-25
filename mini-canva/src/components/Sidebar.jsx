import {
  FiMove,
  FiSquare,
  FiCircle,
  FiType,
  FiImage,
  FiBookmark,
  FiTrash2
} from "react-icons/fi";

import "../styles/Sidebar.css";

function SideBar({
  tool,
  setTool,
  shapes,
  setShapes,
  selectedShapes,
  setSelectedShapes,
  onSaved
}) {

  // DELETE SELECTED OBJECTS
  function handleDelete() {

    // Nothing selected
    if (selectedShapes.length === 0) {
      return;
    }

    // Remove selected shapes
    const remainingShapes = shapes.filter(
      (shape) => !selectedShapes.includes(shape.id)
    );

    setShapes(remainingShapes);

    // Clear selection
    setSelectedShapes([]);
  }

  return (
    <aside className="Sidebar">

      {/* SELECT */}
      <button
        className={
          tool === "select"
            ? "tool-btn active"
            : "tool-btn"
        }
        onClick={() => setTool("select")}
      >
        <FiMove />
        <span>Select</span>
      </button>


      {/* RECTANGLE */}
      <button
        className={
          tool === "rectangle"
            ? "tool-btn active"
            : "tool-btn"
        }
        onClick={() => setTool("rectangle")}
      >
        <FiSquare />
        <span>Rectangle</span>
      </button>


      {/* CIRCLE */}
      <button
        className={
          tool === "circle"
            ? "tool-btn active"
            : "tool-btn"
        }
        onClick={() => setTool("circle")}
      >
        <FiCircle />
        <span>Circle</span>
      </button>


      {/* TEXT */}
      <button
        className={
          tool === "text"
            ? "tool-btn active"
            : "tool-btn"
        }
        onClick={() => setTool("text")}
      >
        <FiType />
        <span>Text</span>
      </button>


      {/* IMAGE */}
      <button
        className={
          tool === "image"
            ? "tool-btn active"
            : "tool-btn"
        }
        onClick={() => setTool("image")}
      >
        <FiImage />
        <span>Image</span>
      </button>

            {/* SAVED */}

      <button
        className={
          tool === "saved"
            ? "tool-btn active"
            : "tool-btn"
        }
        onClick={onSaved}
      >
        <FiBookmark />
        <span>Saved</span>
      </button>

      {/* DELETE */}
      <button
        className={
          tool === "delete"
            ? "tool-btn active delete-btn"
            : "tool-btn delete-btn"
        }
        onClick={handleDelete}
      >
        <FiTrash2 />
        <span>Delete</span>
      </button>

    </aside>
  );
}

export default SideBar;