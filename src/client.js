// import { ApolloClient, InMemoryCache} from '@apollo/client';
// import { checkAuthVar } from './assets/js/authState';

// const client = new ApolloClient({
//     cache: new InMemoryCache({
//         typePolicies: {
//             Query: {
//                 fields: {
//                     authData: {
//                         read() {
//                             return checkAuthVar();
//                         },
//                     },
//                 },
//             },
//         },
//     }),
//     // uri: 'http://localhost:4000/',
//     // credentials: 'include'
// });

// export { client };

import { ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
    cache: new InMemoryCache(),
});

export { client };
