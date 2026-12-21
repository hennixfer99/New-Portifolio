import { Redirect, Route, Switch } from "react-router-dom";
import Homepage from "../pages/Homepage/Homepage";
import Projects from "../pages/Projects/Projects";
import Qualifications from "../pages/Qualifications/Qualifications";

// Um único Switch: a primeira rota que bater é renderizada.
// Qualquer endereço desconhecido (inclusive "/") volta para /sobre.
function Routes() {
    return (
        <Switch>
            <Route path="/sobre" component={Homepage} />
            <Route path="/projetos" component={Projects} />
            <Route path="/qualificacoes" component={Qualifications} />
            <Redirect to="/sobre" />
        </Switch>
    );
}

export default Routes;
