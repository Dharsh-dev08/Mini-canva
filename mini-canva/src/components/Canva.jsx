import { useState, useRef,useEffect } from "react";
import "../styles/Canva.css";

function Canvas({
  shapes,
  setShapes,
  finishDrag,
  tool,
  selectedShapes,
  setSelectedShapes
}) 
{

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartShapes, setDragStartShapes] = useState(null);
  const fileInputRef = useRef(null);

    useEffect(() => {

    if (tool === "image") {

      fileInputRef.current?.click();

    }

  }, [tool]);

  // =====================================
  // CREATE SHAPE
  // =====================================

  function createShape(e) {

    // Don't create if we click
    // an existing object
    console.log("TOOL:", tool);
    if (e.target !== e.currentTarget) {
      return;
    }


    // Only create these shapes
    if (
      tool !== "rectangle" &&
      tool !== "circle" &&
      tool !== "text"
    ) {
      return;
    }


    const newShape = {
      
      id: Date.now(),

      type: tool,

      x: 100 + shapes.length * 20,

      y: 100 + shapes.length * 20,

      width:
        tool === "text"
          ? 200
          : 150,

      height:
        tool === "text"
          ? 50
          : tool === "circle"
          ? 150
          : 100,
      rotation: 45,

      text: "",
      // TEXT PROPERTIES
        fontSize: 16,
        fontFamily: "Arial",
        bold: false,
        italic: false,
        textAlign: "left",
        textColor: "#000000",

      color: "#ffffff"
    };


    setShapes([
      ...shapes,
      newShape
    ]);


    setSelectedShapes([
      newShape.id
    ]);
    console.log("NEW SHAPE:", newShape);
  }


  // =====================================
  // SELECT OBJECT
  // =====================================

function handleMouseDown(e, id) {

  e.stopPropagation();

  // Save the current shapes BEFORE dragging starts
  setDragStartShapes(
    JSON.parse(JSON.stringify(shapes))
  );

  if (e.ctrlKey) {

    if (selectedShapes.includes(id)) {

      setSelectedShapes(
        selectedShapes.filter(
          shapeId => shapeId !== id
        )
      );

    } else {

      setSelectedShapes([
        ...selectedShapes,
        id
      ]);

    }

  } else {

    setSelectedShapes([id]);

  }

  setIsDragging(true);
}

  // =====================================
  // IMAGE UPLOAD
  // =====================================

function handleImageUpload(e) {

  const file = e.target.files[0];

  if (!file) {
    return;
  }

  // Make sure it is an image
  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {

    const newImage = {
      id: Date.now(),

      type: "image",

      x: 100,

      y: 100,

      width: 200,

      height: 150,

      src: reader.result,

      rotation: 0
    };

    setShapes([
      ...shapes,
      newImage
    ]);

    setSelectedShapes([
      newImage.id
    ]);
  };

  reader.readAsDataURL(file);

  // Allow selecting the same image again
  e.target.value = "";
}
  // =====================================
  // MOVE OBJECT
  // =====================================

  function handleMouseMove(e) {

  if (
    !isDragging ||
    selectedShapes.length === 0
  ) {
    return;
  }

  const canvas = e.currentTarget;

  const canvasPosition =
    canvas.getBoundingClientRect();

  setShapes(

    shapes.map((shape) => {

      if (
        !selectedShapes.includes(shape.id)
      ) {
        return shape;
      }

      const newX =
        e.clientX -
        canvasPosition.left -
        shape.width / 2;

      const newY =
        e.clientY -
        canvasPosition.top -
        shape.height / 2;

      return {
        ...shape,
        x: newX,
        y: newY
      };

    })

  );
}


  // =====================================
  // STOP DRAGGING
  // =====================================

function handleMouseUp() {

  if (!isDragging) {
    return;
  }


  setIsDragging(false);


  // Add the state BEFORE dragging
  // to the undo history
  if (dragStartShapes !== null) {

    finishDrag(dragStartShapes);

  }


  setDragStartShapes(null);
}
  // =====================================
  // CHANGE TEXT
  // =====================================

  function changeText(
    id,
    value
  ) {

    setShapes(

      shapes.map((shape) => {

        if (shape.id === id) {

          return {

            ...shape,

            text: value

          };

        }

        return shape;

      })

    );
  }


  return (
    

    <div
      
      className="canvas"

      onClick={createShape}

      onMouseMove={handleMouseMove}

      onMouseUp={handleMouseUp}
      
      onMouseLeave={handleMouseUp}>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleImageUpload}
      />


      {shapes.map((shape, index) => (

        <div

          key={shape.id}


          className={

            shape.type === "circle"

              ? "circle"

              : shape.type === "text"

              ? "text-shape"

              : shape.type === "image"

              ? "image-shape-container"

              : "rectangle"

          }


          style={{
            position: "absolute",  

            left: shape.x,
            top: shape.y,
            width: shape.width,
            height: shape.height,

            zIndex: index + 1,
            transform: `rotate(${shape.rotation || 0}deg)`,
            transformOrigin: "center center",

            backgroundColor:
              shape.type === "rectangle" ||
              shape.type === "circle"
                ? shape.color
                : undefined
          }}


          /*
            IMPORTANT:

            Clicking anywhere on the
            object selects the ENTIRE object.
          */

          onMouseDown={(e) =>
            handleMouseDown(
              e,
              shape.id
            )
          }

        >
          
          {/* =========================
              IMAGE
              ========================= */}

          {shape.type === "image" && (

            <img

              src={shape.src}

              alt="Uploaded"

              className="image-shape"

              draggable={false}

            />

          )}


          {/* =========================
              TEXT
              ========================= */}

          {shape.type === "text" && (
                <input
                  type="text"
                  value={shape.text}
                  placeholder="Type here..."

                  onChange={(e) =>
                    changeText(shape.id, e.target.value)
                  }

                  onMouseDown={(e) => {
                    e.stopPropagation();

                    handleMouseDown(e, shape.id);
                  }}
                  style={{

                    fontSize:
                      `${shape.fontSize || 16}px`,

                    fontFamily: shape.fontFamily || "Arial",

                    fontWeight:
                      shape.bold
                        ? "bold"
                        : "normal",

                    fontStyle:
                      shape.italic
                        ? "italic"
                        : "normal",

                    textAlign:
                      shape.textAlign || "left",

                    color:
                      shape.textColor || "#000000"

                  }}
                />
              )}

          {/* =========================
              SELECTION BORDER
              ========================= */}

          {selectedShapes.includes(
            shape.id
          ) && (

            <div className="selection-border">
            </div>

          )}

        </div>

      ))}

    </div>

  );
}


export default Canvas;