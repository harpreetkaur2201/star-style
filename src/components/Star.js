import { FaStar } from 'react-icons/fa';

function Star({ selected, onSelect }) {
    return (
        <FaStar
            size={40}
            color={selected ? 'gold' : 'lightgray'}
            onClick={onSelect}
            style={{ cursor: 'pointer' }}
        />
    );
}

export default Star;