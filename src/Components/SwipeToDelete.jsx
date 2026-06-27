import { useRef, useState, useEffect, useCallback } from "react";
import { FaTrash } from "react-icons/fa";

const DELETE_WIDTH = 72;
const OPEN_THRESHOLD = 36;

const SwipeToDelete = ({
  children,
  onDelete,
  isOpen,
  onOpen,
  onClose,
}) => {
  const [offset, setOffset] = useState(0);
  const [removing, setRemoving] = useState(false);
  const [dragging, setDragging] = useState(false);

  const startX = useRef(0);
  const startY = useRef(0);
  const startOffset = useRef(0);
  const axisLock = useRef(null);
  const contentRef = useRef(null);
  const deletedRef = useRef(false);

  useEffect(() => {
    if (dragging || removing) return;
    setOffset(isOpen ? -DELETE_WIDTH : 0);
  }, [isOpen, dragging, removing]);

  const clampOffset = useCallback(
    (value) => Math.max(-DELETE_WIDTH, Math.min(0, value)),
    []
  );

  const handlePointerDown = (e) => {
    if (removing) return;
    if (e.target.closest("button")) return;

    startX.current = e.clientX;
    startY.current = e.clientY;
    startOffset.current = offset;
    axisLock.current = null;
    setDragging(true);
    contentRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging || removing) return;

    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;

    if (!axisLock.current) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      axisLock.current = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }

    if (axisLock.current === "y") return;

    e.preventDefault();
    setOffset(clampOffset(startOffset.current + dx));
  };

  const finishDrag = (e) => {
    if (!dragging) return;

    contentRef.current?.releasePointerCapture(e.pointerId);
    setDragging(false);

    if (axisLock.current === "y") {
      axisLock.current = null;
      return;
    }

    if (offset < -OPEN_THRESHOLD) {
      setOffset(-DELETE_WIDTH);
      onOpen();
    } else {
      setOffset(0);
      onClose();
    }

    axisLock.current = null;
  };

  const handleDeleteTap = () => {
    if (removing) return;
    setRemoving(true);
    setOffset(-DELETE_WIDTH * 3);
  };

  const handleTransitionEnd = (e) => {
    if (e.propertyName !== "transform" || !removing || deletedRef.current) return;
    deletedRef.current = true;
    onDelete();
  };

  return (
    <div
      className={`relative overflow-hidden border-b border-gray-100 dark:border-gray-700 last:border-0 transition-all duration-300 ease-out ${
        removing ? "max-h-0 opacity-0 -mt-px" : "max-h-32 opacity-100"
      }`}
    >
      <div
        className="absolute inset-y-0 right-0 flex items-stretch"
        style={{ width: DELETE_WIDTH }}
        aria-hidden={offset > -OPEN_THRESHOLD}
      >
        <button
          type="button"
          onClick={handleDeleteTap}
          aria-label="Delete transaction"
          className="w-full bg-red-500 hover:bg-red-600 active:bg-red-700 text-white flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors"
        >
          <FaTrash size={16} />
          <span>Delete</span>
        </button>
      </div>

      <div
        ref={contentRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onTransitionEnd={handleTransitionEnd}
        style={{ transform: `translateX(${offset}px)` }}
        className={`relative bg-white dark:bg-gray-800 touch-pan-y ${
          dragging ? "" : "transition-transform duration-200 ease-out"
        } ${removing ? "transition-transform duration-300 ease-in" : ""}`}
      >
        {children}
      </div>
    </div>
  );
};

export default SwipeToDelete;
