function Dialog({ closeDialog }) {

    return (
        <div className="dialog">

            <div className="dialog-box">

                <h2>Rating Summary</h2>

                <p>Thank you for rating.</p>

                <button className="close-btn" onClick={closeDialog}>
                    Close
                </button>

            </div>

        </div>
    );
}

export default Dialog;