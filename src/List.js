import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
function List({ adding = [], deleteTask }) {

    return (
        <div className="container mt-5 p-4 border border-primary rounded-2 bg-light">
            <h3 className="text-center">List Of Task</h3>
            {adding.map((item, index) => (

                <div
                    key={index}
                    className="d-flex justify-content-between align-items-center border border-dark rounded p-2 mb-2"
                >

                    <h6 className="mb-0">
                        {item}
                    </h6>

                    <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteTask(index)}
                    >
                         <FontAwesomeIcon icon={faTrash} />
                    </button>

                </div>

            ))}

        </div>
    );
}

export default List;