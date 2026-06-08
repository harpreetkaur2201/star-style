import { useState } from 'react';
import Star from './Star';

function StarRating({ openDialog }) {

    const [rating, setRating] = useState(0);

    const words = [
        'No Rating',
        'Bad',
        'Okay',
        'Good',
        'Very Good',
        'Excellent'
    ];

    return (
        <section className="card">

            <h1>Rating System</h1>

            <div className="image-box">
                <img src="/image/image.png" alt="Rate" />
            </div>

            <div className="stars">
                {[1,2,3,4,5].map((star) => (
                    <Star
                        key={star}
                        selected={star <= rating}
                        onSelect={() => setRating(star)}
                    />
                ))}
            </div>

            <h2>{words[rating]}</h2>

            <button className="open-btn" onClick={openDialog}>
                View Rating
            </button>

        </section>
    );
}

export default StarRating;