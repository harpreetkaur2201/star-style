import { useState } from 'react';
import StarRating from './components/StarRating';
import Dialog from './components/Dialog';

function App() {

    const [showDialog, setShowDialog] = useState(false);

    return (
        <div className="container">

            <StarRating openDialog={() => setShowDialog(true)} />

            {showDialog && (
                <Dialog closeDialog={() => setShowDialog(false)} />
            )}

        </div>
    );
}

export default App;