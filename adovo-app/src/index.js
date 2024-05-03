import React from 'react';
import * as ReactDOM from 'react-dom/client';
import {ThemeProvider} from "styled-components";
import { Provider } from "react-redux";

import App from './app/App';
import theme from './theme/Theme';
import GlobalStyles from './theme/GlobalStyles';
import store from "./redux/configureStore";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <Provider store={store}>
            <ThemeProvider theme={theme.lightTheme}>
                <>
                    <GlobalStyles/>
                    <App/>
                </>
            </ThemeProvider>
        </Provider>
    </React.StrictMode>
);

