import React from 'react';
import ReactDOM from 'react-dom';
import {ThemeProvider} from "styled-components";
import { Provider } from "react-redux";

import App from './app/App';
import theme from './theme/Theme';
import GlobalStyles from './theme/GlobalStyles';
import store from "./redux/configureStore";


ReactDOM.render(
    <React.StrictMode>
        <Provider store={store}>
            <ThemeProvider theme={theme.lightTheme}>
                <>
                    <GlobalStyles/>
                    <App/>
                </>
            </ThemeProvider>
        </Provider>
    </React.StrictMode>,
    document.getElementById('root')
);

