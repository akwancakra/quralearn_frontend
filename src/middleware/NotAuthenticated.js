import { useReactiveVar } from '@apollo/client';
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { checkAuthVar } from '../assets/js/authState';

const NotAuthenticated = (props) => {
    const auth = useReactiveVar(checkAuthVar);
    const navigate = useNavigate();

    useEffect(() => {
        if (auth?.isLoggedIn) {
            navigate("/");
        }
    }, []);

    return props.render
}

export default NotAuthenticated