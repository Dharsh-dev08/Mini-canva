import { useState, useEffect, useCallback} from "react";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import NavBar from "./components/Navbar";
import SideBar from "./components/Sidebar";
import Canva from "./components/Canva";
import Properties from "./components/Properties";
import SavedDesigns from "./components/SavedDesigns";

import "./App.css";


function App() {


  /* ================================
     CANVAS SHAPES
  ================================= */

  const [shapes, setShapes] = useState(() => {

    const saved =
      localStorage.getItem("canvasShapes");

    return saved
      ? JSON.parse(saved)
      : [];
  });

    /* ================================
     SELECTED SHAPES
  ================================= */

  const [selectedShapes, setSelectedShapes] =
    useState([]);



/* ================================
   UNDO / REDO HISTORY
================================ */

const [history, setHistory] = useState([]);
const [future, setFuture] = useState([]);


/* ================================
   NORMAL SHAPE UPDATE
================================ */

const updateShapes = useCallback((newShapes) => {

  setHistory(prev => [
    ...prev,
    shapes
  ]);

  setShapes(newShapes);

  setFuture([]);

}, [shapes]);

function finishDrag(previousShapes) {

  setHistory(prev => [
    ...prev,
    previousShapes
  ]);

  setFuture([]);
}

/* ================================
   UNDO
================================ */

const undo = useCallback(() => {

  if (history.length === 0) {
    return;
  }

  const previousShapes =
    history[history.length - 1];

  setFuture(prev => [
    shapes,
    ...prev
  ]);

  setShapes(previousShapes);

  setHistory(prev =>
    prev.slice(0, -1)
  );

  setSelectedShapes([]);

}, [history, shapes]);


/* ================================
   REDO
================================ */

const redo = useCallback(() => {

  if (future.length === 0) {
    return;
  }

  const nextShapes =
    future[0];

  setHistory(prev => [
    ...prev,
    shapes
  ]);

  setShapes(nextShapes);

  setFuture(prev =>
    prev.slice(1)
  );

  setSelectedShapes([]);

}, [future, shapes]);

/* ================================
   KEYBOARD UNDO / REDO
================================ */

useEffect(() => {

  function handleUndoRedo(e) {

    // =========================
    // REDO
    // Ctrl + Shift + Z
    // =========================

    if (
      e.ctrlKey &&
      e.shiftKey &&
      e.key.toLowerCase() === "z"
    ) {

      e.preventDefault();

      redo();

      return;
    }


    // =========================
    // UNDO
    // Ctrl + Z
    // =========================

    if (
      e.ctrlKey &&
      !e.shiftKey &&
      e.key.toLowerCase() === "z"
    ) {

      e.preventDefault();

      undo();

      return;
    }


    // =========================
    // REDO
    // Ctrl + Y
    // =========================

    if (
      e.ctrlKey &&
      e.key.toLowerCase() === "y"
    ) {

      e.preventDefault();

      redo();

      return;
    }

  }


  window.addEventListener(
    "keydown",
    handleUndoRedo
  );


  return () => {

    window.removeEventListener(
      "keydown",
      handleUndoRedo
    );

  };

}, [undo, redo]);

// =====================================
// COPY / PASTE / DUPLICATE
// =====================================

const [clipboard, setClipboard] = useState([]);


useEffect(() => {

  function handleKeyboard(e) {

    // Don't interfere with typing inside
    // the text input
    if (
      e.target.tagName === "INPUT" ||
      e.target.tagName === "TEXTAREA"
    ) {
      return;
    }


    // =========================
    // COPY
    // Ctrl + C
    // =========================

    if (
      e.ctrlKey &&
      e.key.toLowerCase() === "c"
    ) {

      if (selectedShapes.length === 0) {
        return;
      }

      const copiedShapes = shapes.filter(
        shape =>
          selectedShapes.includes(shape.id)
      );

      setClipboard(
        JSON.parse(
          JSON.stringify(copiedShapes)
        )
      );

      return;
    }


    // =========================
    // PASTE
    // Ctrl + V
    // =========================

    if (
      e.ctrlKey &&
      e.key.toLowerCase() === "v"
    ) {

      if (clipboard.length === 0) {
        return;
      }

      const pastedShapes =
        clipboard.map(shape => ({

          ...shape,

          id:
            Date.now() +
            Math.random(),

          x: shape.x + 20,

          y: shape.y + 20

        }));


      updateShapes([
        ...shapes,
        ...pastedShapes
      ]);


      setSelectedShapes(
        pastedShapes.map(
          shape => shape.id
        )
      );

      return;
    }


    // =========================
    // DUPLICATE
    // Ctrl + D
    // =========================

    if (
      e.ctrlKey &&
      e.key.toLowerCase() === "d"
    ) {

      e.preventDefault();

      if (selectedShapes.length === 0) {
        return;
      }

      const duplicatedShapes =
        shapes
          .filter(shape =>
            selectedShapes.includes(
              shape.id
            )
          )
          .map(shape => ({

            ...shape,

            id:
              Date.now() +
              Math.random(),

            x: shape.x + 20,

            y: shape.y + 20

          }));


      updateShapes([
        ...shapes,
        ...duplicatedShapes
      ]);


      setSelectedShapes(
        duplicatedShapes.map(
          shape => shape.id
        )
      );

    }

  }


  document.addEventListener(
    "keydown",
    handleKeyboard
  );


  return () => {

    document.removeEventListener(
      "keydown",
      handleKeyboard
    );

  };

}, [
  shapes,
  selectedShapes,
  clipboard,
  updateShapes
]);

  /* ================================
     TOOL
  ================================= */

  const [tool, setTool] = useState("select");

  /* ================================
     THEME
  ================================= */

  const [darkMode, setDarkMode] =
    useState(false);

  const [designTitle, setDesignTitle] = useState("Untitled Design");
  /* ================================
     PAGE
  ================================= */

  const [page, setPage] =
    useState("editor");


  /* ================================
     SAVED DESIGNS
  ================================= */

  const [savedDesigns, setSavedDesigns] =
    useState(() => {

      const saved =
        localStorage.getItem("savedDesigns");

      return saved
        ? JSON.parse(saved)
        : [];
    });


  /* ================================
     SAVE CURRENT CANVAS
  ================================= */

  useEffect(() => {

    localStorage.setItem(
      "canvasShapes",
      JSON.stringify(shapes)
    );

  }, [shapes]);


  /* ================================
     SAVE DESIGNS
  ================================= */

  useEffect(() => {

    localStorage.setItem(
      "savedDesigns",
      JSON.stringify(savedDesigns)
    );

  }, [savedDesigns]);


  /* ================================
     SAVE DESIGN BUTTON
  ================================= */

  function saveDesign() {

    // Don't save empty canvas

    if (shapes.length === 0) {

      alert(
        "There is nothing to save."
      );

      return;
    }


    const newDesign = {

      id: Date.now(),

      name:
        `Design ${savedDesigns.length + 1}`,

      shapes: JSON.parse(
        JSON.stringify(shapes)
      ),

      createdAt:
        new Date().toLocaleString()

    };


    setSavedDesigns([
      ...savedDesigns,
      newDesign
    ]);


    alert("Design saved!");
  }

  function createNewPage() {

  const hasContent = shapes.length > 0;

  if (hasContent) {

    const confirmNewPage = window.confirm(
      "Start a new page? Make sure you save your current design first."
    );

    if (!confirmNewPage) {
      return;
    }
  }

  // Remove everything from current canvas
  setShapes([]);

  // Remove selection
  setSelectedShapes([]);

  // Go back to Select tool
  setTool("select");
}

  /* ================================
     OPEN DESIGN
  ================================= */

  function openDesign(design) {

    setShapes(
      JSON.parse(
        JSON.stringify(design.shapes)
      )
    );


    setSelectedShapes([]);


    setTool("select");


    // Go back to Canva

    setPage("editor");
  }


  /* ================================
     DELETE SAVED DESIGN
  ================================= */

  function deleteDesign(id) {

    const confirmDelete =
      window.confirm(
        "Delete this saved design?"
      );


    if (!confirmDelete) {
      return;
    }


    setSavedDesigns(
      savedDesigns.filter(
        design => design.id !== id
      )
    );
  }

  /* ================================
     DOWNLOAD PDF
  ================================= */
    function downloadPDF() {

      const canvasElement =
        document.querySelector(".canvas");

      if (!canvasElement) {
        alert("Canvas not found.");
        return;
      }

      html2canvas(canvasElement, {
        backgroundColor: "#ffffff",
        scale: 2,
        useCORS: true,

        ignoreElements: (element) =>
          element.classList?.contains(
            "selection-border"
          )

      }).then((canvas) => {

        const imageData =
          canvas.toDataURL("image/png");

        const title =
          designTitle.trim() || "Untitled Design";

        const titleHeight = 60;

        const pdf = new jsPDF({
          orientation: "landscape",
          unit: "px",
          format: [
            canvas.width,
            canvas.height + titleHeight
          ]
        });

        // PDF title
        pdf.setFontSize(24);

        pdf.text(
          title,
          canvas.width / 2,
          35,
          {
            align: "center"
          }
        );

        // Canva design
        pdf.addImage(
          imageData,
          "PNG",
          0,
          titleHeight,
          canvas.width,
          canvas.height
        );

        // File name
        pdf.save(`${title}.pdf`);

      });
    }
  /* ================================
     SAVED DESIGNS PAGE
  ================================= */

  if (page === "saved") {

    return (

      <SavedDesigns

        savedDesigns={savedDesigns}

        onOpen={openDesign}

        onDelete={deleteDesign}

        onBack={() =>
          setPage("editor")
        }

      />

    );
  }


  return (

    <div className={darkMode ? "app dark" : "app"}>

      {/* NAVBAR */}

      <NavBar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onSave={saveDesign}
        onUndo={undo}
        onRedo={redo}
        onDownloadPDF={downloadPDF}
      />


      {/* THREE COLUMN EDITOR */}

      <div className="editor">


        {/* LEFT - SIDEBAR */}

        <SideBar
          tool={tool}
          setTool={setTool}

          shapes={shapes}
          setShapes={setShapes}

          selectedShapes={selectedShapes}
          setSelectedShapes={setSelectedShapes}

          onSaved={() => setPage("saved")}
        />


        {/* CENTER - CANVA */}

        <div className="canvas-section">

            <input
            type="text"
            className="design-title"
            value={designTitle}
            onChange={(e) =>
              setDesignTitle(e.target.value)
            }
          />

          <div className="canvas-area">

            <Canva
              shapes={shapes}
              setShapes={setShapes}
              updateShapes={updateShapes}
              finishDrag={finishDrag}
              tool={tool}
              selectedShapes={selectedShapes}
              setSelectedShapes={setSelectedShapes}
            />

          </div>

          <button
            className="new-page-link"
            onClick={createNewPage}
          >
            + New Page
          </button>

        </div>


        {/* RIGHT - PROPERTIES */}

        <Properties
          shapes={shapes}
          setShapes={updateShapes}

          selectedShapes={selectedShapes}
          setSelectedShapes={setSelectedShapes}
        />

      </div>

    </div>

  );
}


export default App;