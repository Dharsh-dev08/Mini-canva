import "../styles/SavedDesigns.css";

function SavedDesigns({
  savedDesigns,
  onOpen,
  onDelete,
  onBack
}) {

  return (
    <div className="saved-page">

      {/* Header */}

      <div className="saved-header">

        <h1>Saved Designs</h1>

        <button
          className="back-btn"
          onClick={onBack}
        >
          ← Back to Editor
        </button>

      </div>


      {/* No designs */}

      {savedDesigns.length === 0 ? (

        <div className="empty-saved">

          <h2>No saved designs</h2>

          <p>
            Create something in Canva and save it here.
          </p>

        </div>

      ) : (

        <div className="saved-gallery">

          {savedDesigns.map((design) => (

            <div
              className="saved-card"
              key={design.id}
            >

              {/* Preview */}

              <div className="design-preview">

                {design.shapes.map((shape) => (

                  <div
                    key={shape.id}

                    className={
                      shape.type === "circle"
                        ? "preview-circle"
                        : shape.type === "text"
                        ? "preview-text"
                        : shape.type === "image"
                        ? "preview-image"
                        : "preview-rectangle"
                    }

                    style={{
                      left: `${shape.x * 0.45}px`,
                      top: `${shape.y * 0.45}px`,
                      width: `${shape.width * 0.45}px`,
                      height: `${shape.height * 0.45}px`
                    }}
                  >

                    {/* Text */}

                    {shape.type === "text" && (
                      <span>
                        {shape.text}
                      </span>
                    )}


                    {/* Image */}

                    {shape.type === "image" &&
                      shape.src && (
                        <img
                          src={shape.src}
                          alt="Saved design"
                        />
                      )
                    }

                  </div>

                ))}

              </div>


              {/* Design information */}

              <div className="design-info">

                <h3>
                  {design.name}
                </h3>

                <p>
                  {design.shapes.length} objects
                </p>

              </div>


              {/* Buttons */}

              <div className="design-actions">

                <button
                  className="open-btn"
                  onClick={() => onOpen(design)}
                >
                  Open
                </button>

                <button
                  className="delete-btn"
                  onClick={() => onDelete(design.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default SavedDesigns;