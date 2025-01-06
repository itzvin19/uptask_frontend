import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import DashboardView from "@/views/DashboardView";
import CreateProject from "./views/projects/CreateProject";
import EditProject from "./views/projects/EditProject";
import ProjectDetailsView from "./views/projects/ProjectDetailsView";
import AuthLayout from "./layouts/AuthLayout";
import LoginView from "./views/auth/LoginView";
import RegisterView from "./views/auth/RegisterView";
import ConfirmAccountView from "./views/auth/ConfirmAccountView";
import RequestNewCode from "./views/auth/RequestNewCode";
import ForgotPasswordView from "./views/auth/ForgotPasswordView";
import NewPasswordView from "./views/auth/NewPasswordView";
import ProjectTeamView from "./views/projects/ProjectTeamView";
import ProfileLayout from "./layouts/ProfileLayout";
import ProfileView from "./views/profile/ProfileView";
import ChangePasswordView from "./views/profile/ChangePasswordView";
import NotFound from "./views/NotFound";

export const Router = () => (
    <BrowserRouter>
        <Routes>
            <Route element={<AppLayout />}>
                <Route path='/' index element={<DashboardView />} />
                <Route path='/projects/create' element={<CreateProject />} />
                <Route path='/projects/:projectId' element={<ProjectDetailsView />} />
                <Route path='/projects/:projectId/edit' element={<EditProject />} />
                <Route path='/projects/:projectId/team' element={<ProjectTeamView />} />
                <Route element={<ProfileLayout />}>
                    <Route path='/profile' element={<ProfileView />} />
                    <Route path='/profile/password' element={<ChangePasswordView />} />
                </Route>
            </Route>

            <Route element={<AuthLayout />}>
                <Route path='/auth/login' element={<LoginView />} />
                <Route path='/auth/register' element={<RegisterView />} />
                <Route path='/auth/confirm-account' element={<ConfirmAccountView />} />
                <Route path='/auth/request-code' element={<RequestNewCode />} />
                <Route path='/auth/forgot-password' element={<ForgotPasswordView />} />
                <Route path='/auth/new-password' element={<NewPasswordView />} />
            </Route>
            <Route element={<AuthLayout/>}>
                <Route path="*" element={<NotFound/>}/>
            </Route>
        </Routes>
    </BrowserRouter>
)