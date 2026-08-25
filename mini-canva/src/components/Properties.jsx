import "../styles/Properties.css";

function Properties({
  shapes,
  setShapes,
  selectedShapes,
  setSelectedShapes
}) {

  // No object selected
  if (selectedShapes.length === 0) {
    return (
      <aside className="properties">
        <h3>Properties</h3>
        <p className="no-selection">
          Select an object
        </p>
      </aside>
    );
  }

  // Get selected object
  const selectedShape = shapes.find(
    shape => shape.id === selectedShapes[0]
  );

  if (!selectedShape) {
    return (
      <aside className="properties">
        <h3>Properties</h3>
        <p className="no-selection">
          Select an object
        </p>
      </aside>
    );
  }


  // =========================
  // WIDTH
  // =========================

  function changeWidth(e) {

    const value = Number(e.target.value);

    setShapes(
      shapes.map(shape =>
        shape.id === selectedShape.id
          ? {
              ...shape,
              width: value
            }
          : shape
      )
    );
  }


  // =========================
  // HEIGHT
  // =========================

  function changeHeight(e) {

    const value = Number(e.target.value);

    setShapes(
      shapes.map(shape =>
        shape.id === selectedShape.id
          ? {
              ...shape,
              height: value
            }
          : shape
      )
    );
  }


  // =========================
  // SHAPE COLOR
  // =========================

  function changeColor(e) {

    setShapes(
      shapes.map(shape =>
        shape.id === selectedShape.id
          ? {
              ...shape,
              color: e.target.value
            }
          : shape
      )
    );
  }


  // =========================
  // FONT SIZE
  // =========================

  function changeFontSize(e) {

    const value = Number(e.target.value);

    setShapes(
      shapes.map(shape =>
        shape.id === selectedShape.id
          ? {
              ...shape,
              fontSize: value
            }
          : shape
      )
    );
  }


  // =========================
  // BOLD
  // =========================

  function toggleBold() {

    setShapes(
      shapes.map(shape =>
        shape.id === selectedShape.id
          ? {
              ...shape,
              bold: !shape.bold
            }
          : shape
      )
    );
  }


  // =========================
  // ITALIC
  // =========================

  function toggleItalic() {

    setShapes(
      shapes.map(shape =>
        shape.id === selectedShape.id
          ? {
              ...shape,
              italic: !shape.italic
            }
          : shape
      )
    );
  }


  // =========================
  // TEXT ALIGNMENT
  // =========================

  function changeAlignment(e) {

    setShapes(
      shapes.map(shape =>
        shape.id === selectedShape.id
          ? {
              ...shape,
              textAlign: e.target.value
            }
          : shape
      )
    );
  }


  // =========================
  // TEXT COLOR
  // =========================

  function changeTextColor(e) {

    setShapes(
      shapes.map(shape =>
        shape.id === selectedShape.id
          ? {
              ...shape,
              textColor: e.target.value
            }
          : shape
      )
    );
  }

    function selectLayer(id) {
      setSelectedShapes([id]);
    }

    

    // =========================
// BRING FORWARD
// =========================

function bringForward() {

  if (selectedShapes.length === 0) {
    return;
  }

  const selectedId = selectedShapes[0];

  const index = shapes.findIndex(
    shape => shape.id === selectedId
  );

  // Already at the front
  if (index === shapes.length - 1) {
    return;
  }

  const newShapes = [...shapes];

  // Swap with the object above it
  const temp = newShapes[index];

  newShapes[index] =
    newShapes[index + 1];

  newShapes[index + 1] = temp;

  setShapes(newShapes);
}


// =========================
// SEND BACKWARD
// =========================

function sendBackward() {

  if (selectedShapes.length === 0) {
    return;
  }

  const selectedId = selectedShapes[0];

  const index = shapes.findIndex(
    shape => shape.id === selectedId
  );

  // Already at the back
  if (index === 0) {
    return;
  }

  const newShapes = [...shapes];

  // Swap with the object below it
  const temp = newShapes[index];

  newShapes[index] =
    newShapes[index - 1];

  newShapes[index - 1] = temp;

  setShapes(newShapes);
}


// =========================
// BRING TO FRONT
// =========================

function bringToFront() {

  if (selectedShapes.length === 0) {
    return;
  }

  const selectedId = selectedShapes[0];

  const selectedObject =
    shapes.find(
      shape => shape.id === selectedId
    );

  if (!selectedObject) {
    return;
  }

  const remainingShapes =
    shapes.filter(
      shape => shape.id !== selectedId
    );

  setShapes([
    ...remainingShapes,
    selectedObject
  ]);
}


// =========================
// SEND TO BACK
// =========================

function sendToBack() {

  if (selectedShapes.length === 0) {
    return;
  }

  const selectedId = selectedShapes[0];

  const selectedObject =
    shapes.find(
      shape => shape.id === selectedId
    );

  if (!selectedObject) {
    return;
  }

  const remainingShapes =
    shapes.filter(
      shape => shape.id !== selectedId
    );

  setShapes([
    selectedObject,
    ...remainingShapes
  ]);
}

  return (
    <aside className="properties">

      <h3>Properties</h3>


      {/* =========================
          WIDTH
      ========================= */}

      <div className="property-group">

        <label>
          Width
        </label>

        <input
          type="number"
          value={selectedShape.width}
          onChange={changeWidth}
        />

      </div>


      {/* =========================
          HEIGHT
      ========================= */}

      <div className="property-group">

        <label>
          Height
        </label>

        <input
          type="number"
          value={selectedShape.height}
          onChange={changeHeight}
        />

      </div>

      {/* =========================
          ROTATION
      ========================= */}

      <div className="property-group">

        <label>Rotation</label>

        <input
          type="number"
          value={selectedShape.rotation ?? 0}
          onChange={(e) => {

            const rotation =
              Number(e.target.value);

            const updatedShapes =
              shapes.map((shape) => {

                if (
                  shape.id === selectedShape.id
                ) {

                  return {
                    ...shape,
                    rotation
                  };

                }

                return shape;

              });

            setShapes(updatedShapes);

          }}
        />

      </div>

      {/* =========================
          SHAPE COLOR
      ========================= */}

      {selectedShape.type !== "image" &&
       selectedShape.type !== "text" && (

        <div className="property-group">

          <label>
            Color
          </label>

          <input
            className="color-input"
            type="color"
            value={
              selectedShape.color ||
              "#ffffff"
            }
            onChange={changeColor}
          />

        </div>

      )}


      {/* =========================
          TEXT PROPERTIES
      ========================= */}

      {selectedShape.type === "text" && (

        <div className="text-properties">

          <h4>Text</h4>


          {/* FONT SIZE */}

          <div className="property-group">

            <label>
              Font Size
            </label>

            <input
              type="number"
              min="8"
              max="100"
              value={
                selectedShape.fontSize ||
                16
              }
              onChange={changeFontSize}
            />

          </div>

            {/* FONT FAMILY */}

              <div className="property-group">

                <label>
                  Font Family
                </label>

                <select
                  value={
                    selectedShape.fontFamily ||
                    "Arial"
                  }
                  onChange={(e) => {

                    setShapes(
                      shapes.map(shape =>
                        shape.id === selectedShape.id
                          ? {
                              ...shape,
                              fontFamily: e.target.value
                            }
                          : shape
                      )
                    );

                  }}
                >

                  <option value="Arial">
                    Arial
                  </option>

                  <option value="Verdana">
                    Verdana
                  </option>

                  <option value="Tahoma">
                    Tahoma
                  </option>

                  <option value="Trebuchet MS">
                    Trebuchet MS
                  </option>

                  <option value="Georgia">
                    Georgia
                  </option>

                  <option value="Times New Roman">
                    Times New Roman
                  </option>

                  <option value="Courier New">
                    Courier New
                  </option>

                  <option value="Impact">
                    Impact
                  </option>

                  <option value="Comic Sans MS">
                    Comic Sans MS
                  </option>

                </select>

              </div>    

          {/* BOLD + ITALIC */}

          <div className="text-style-buttons">

            <button
              type="button"
              className={
                selectedShape.bold
                  ? "style-btn active"
                  : "style-btn"
              }
              onClick={toggleBold}
            >
              <strong>B</strong>
            </button>


            <button
              type="button"
              className={
                selectedShape.italic
                  ? "style-btn active"
                  : "style-btn"
              }
              onClick={toggleItalic}
            >
              <em>I</em>
            </button>

          </div>


          {/* ALIGNMENT */}

          <div className="property-group">

            <label>
              Alignment
            </label>

            <select
              value={
                selectedShape.textAlign ||
                "left"
              }
              onChange={changeAlignment}
            >

              <option value="left">
                Left
              </option>

              <option value="center">
                Center
              </option>

              <option value="right">
                Right
              </option>

            </select>

          </div>


          {/* TEXT COLOR */}

          <div className="property-group">

            <label>
              Text Color
            </label>

            <input
              className="color-input"
              type="color"
              value={
                selectedShape.textColor ||
                "#000000"
              }
              onChange={changeTextColor}
            />

          </div>

        </div>

      )}
        {/* =========================
            LAYERS
        ========================= */}

        <div className="layer-properties">

          <h4>Layers</h4>

          <select
            className="layer-select"
            value=""
            onChange={(e) => {

              const action = e.target.value;

              if (action === "forward") {
                bringForward();
              }

              if (action === "backward") {
                sendBackward();
              }

              if (action === "front") {
                bringToFront();
              }

              if (action === "back") {
                sendToBack();
              }

            }}
            disabled={selectedShapes.length === 0}
          >

            <option value="">
              Select layer action
            </option>

            <option value="forward">
              ↑ Bring Forward
            </option>

            <option value="backward">
              ↓ Send Backward
            </option>

            <option value="front">
              ⬆ Bring to Front
            </option>

            <option value="back">
              ⬇ Send to Back
            </option>

          </select>

        </div>
        {/* =========================
    LAYERS PANEL
========================= */}

<div className="layers-panel">

  <h4>Layers</h4>

  <div className="layers-list">

    {[...shapes].reverse().map((shape) => (

      <div
        key={shape.id}

        className={
          selectedShapes.includes(shape.id)
            ? "layer-item active"
            : "layer-item"
        }

        onClick={() =>
          selectLayer(shape.id)
        }
      >

        <span className="layer-icon">

          {shape.type === "rectangle" && "▭"}

          {shape.type === "circle" && "○"}

          {shape.type === "text" && "T"}

          {shape.type === "image" && "🖼"}

        </span>

        <span className="layer-name">

          {shape.type === "rectangle"
            ? "Rectangle"
            : shape.type === "circle"
            ? "Circle"
            : shape.type === "text"
            ? shape.text || "Text"
            : "Image"}

        </span>

      </div>

    ))}

  </div>

</div>
    </aside>
  );
}

export default Properties;