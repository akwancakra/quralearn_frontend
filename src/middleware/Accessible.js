import { useReactiveVar } from '@apollo/client';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { selectedDataVar } from '../assets/js/selectedDataState';

const Accessible = (props) => {
    const selectedData = useReactiveVar(selectedDataVar);
    const navigate = useNavigate();
    const location = useLocation();
    const receivedData = location.state;

    const pageType = props.type;
    const isAllowed = Boolean(
        receivedData?.accessible &&
        selectedData?.data &&
        selectedData.data.length > 0
    );

    useEffect(() => {
        if (!isAllowed) {
            localStorage.removeItem('selectedData');
            navigate(pageType ? `/${pageType}` : '/', { replace: true });
        }
    }, [isAllowed, navigate, pageType]);

    if (!isAllowed) {
        return null;
    }

    return props.render;
};

Accessible.propTypes = {
    type: PropTypes.string,
    render: PropTypes.node.isRequired,
};

export default Accessible;
