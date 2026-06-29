import { faTrash, faTrashAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "./Button";

function DeleteProjectDialog({ onConfirm, onCancel, isDeleting }) {
  return (
    <div>
      <div className="fixed inset-0 w-screen h-screen z-20 bg-slate-600/40"></div>
      <div className="fixed bg-white z-30 -translate-1/2 left-1/2 top-1/2 p-8 max-h-[96vh] overflow-auto rounded-3xl">
        <h4 className="flex gap-2 items-center text-2xl font-heading mb-2">
          <FontAwesomeIcon
            icon={faTrashAlt}
            className="text-red-500 text-lg p-2 bg-slate-200 rounded-full"
          />
          Delete Item?
        </h4>
        <p className="text-slate-600 ml-1 mb-5">This action cannot be undone</p>
        <div className="flex justify-center items-center gap-4">
          <Button
            label="Cancel"
            className="button-md border border-slate-400 bg-primary/10"
            onClick={onCancel}
          />
          <Button
            label={isDeleting ? "Deleting..." : "Delete"}
            className="button-md bg-red-600 text-white"
            onClick={onConfirm}
            isDisabled={isDeleting}
          />
        </div>
      </div>
    </div>
  );
}

export default DeleteProjectDialog;
