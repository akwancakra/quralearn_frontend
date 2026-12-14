import { useReactiveVar } from '@apollo/client';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkAuthVar } from '../assets/js/authState';

const NotAuthenticated = (props) => {
    const auth = useReactiveVar(checkAuthVar);
    const navigate = useNavigate();
    const isLoggedIn = Boolean(auth?.isLoggedIn);

    useEffect(() => {
        if (isLoggedIn) {
            navigate('/', { replace: true });
        }
    }, [isLoggedIn, navigate]);

    if (isLoggedIn) {
        return null;
    }

    return props.render;
};

NotAuthenticated.propTypes = {
    render: PropTypes.node.isRequired,
};

export default NotAuthenticated;
