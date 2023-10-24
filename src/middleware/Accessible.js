import { useReactiveVar } from '@apollo/client';
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { selectedDataVar } from '../assets/js/selectedDataState';

const Accessible = (props) => {
    const selectedData = useReactiveVar(selectedDataVar);
    const navigate = useNavigate();
    const location = useLocation();
    const receivedData = location.state;

    const pageType = props.type;

    useEffect(() => {
        if (!receivedData?.accessible ||  !selectedData?.data || selectedData?.data?.length === 0) {
            localStorage.removeItem("selectedData");
            navigate(pageType ? "/"+pageType : "/");
        }
    }, []);

    return props.render
}

export default Accessible