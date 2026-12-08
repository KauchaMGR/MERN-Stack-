// custom hook to fetch students data from an API
import {useState, useEffect} from 'react'


// this function will act as the custom hook to fetch students data from an API
function useStudents() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


useEffect(() => {
    async function fetchStudents() {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!response.ok) {
                throw new Error('Failed to fetch students');
            }
            const data = await response.json();
            setStudents(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    fetchStudents();
}, []);

    return { students, loading, error };
}

export default useStudents;// using export so  it can be impoerted in other components

//next we are going  for the useMemo and useCallback hooks to optimize the performance of our application by memoizing the students data and the function to fetch students data.8