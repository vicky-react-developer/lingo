import { Routes, Route } from 'react-router';

import PublicRoutes from './PublicRoutes';
import ProtectedRoutes from './ProtectedRoutes';
import AdminProtectedRoutes from './AdminProtectedRoutes';

import Login from '../pages/Login';
import SplashScreen from '../pages/SplashScreen';
import ForgotPassword from '../pages/ForgotPassword';
import Register from '../pages/Register';
import ChatPage from '../pages/ChatPage';
import Home from '../pages/Home';
import TopicList from '../pages/TopicList';
import PassageList from '../pages/PassageList';
import Resetpassword from '../pages/Resetpassword';
import NotFound from '../pages/NotFound';
import ChatHistory from '../pages/ChatHistory';
import MyProfile from '../pages/Myprofile';
import ChangePassword from '../pages/ChangePassword';
import FunctionalTasksList from '../pages/FunctionalTasksList';
import FunctionalTask from '../pages/FunctionalTask';
import StoryTranslation from '../pages/StoryTranslation';
import HistoryCategory from '../pages/HistoryCategory';
import Modes from '../pages/Modes';
import TaskList from '../pages/TasksList';
import TaskExercise from '../pages/TaskExercise';
import Reports from '../pages/Reports';
import AllTasksReport from '../pages/AllTaskReport';
import FunctionalTasksReport from '../pages/FunctionalTasksReport';
import ReportDetails from '../pages/ReportDetails';

import AdminLogin from '../pages/admin/AdminLogin';
import Students from '../pages/admin/Students';
import Faculties from '../pages/admin/Faculties';

import UserLayout from '../layouts/UserLayout';
import AdminLayout from '../layouts/Adminlayout';

export default function AppRoutes() {
    return (
        <>
            <Routes>
                <Route path="/" element={<SplashScreen />} />

                <Route path="/admin/login" element={<AdminLogin />} />

                <Route element={<PublicRoutes />}>
                    <Route element={<UserLayout />} >
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/reset-password" element={<Resetpassword />} />
                        <Route path="/forgot-password" element={<ForgotPassword />} />
                    </Route>
                </Route>

                <Route element={<ProtectedRoutes />}>
                    <Route element={<UserLayout />}>
                        <Route path="/home" element={<Home />} />
                        <Route path="/chat" element={<ChatPage />} />
                        <Route path="/topic" element={<TopicList />} />
                        <Route path="/passage" element={<PassageList />} />
                        <Route path="/chat-history" element={<ChatHistory />} />
                        <Route path="/profile" element={<MyProfile />} />
                        <Route path="/change-password" element={<ChangePassword />} />
                        <Route path="/task-list" element={<FunctionalTasksList />} />
                        <Route path="/functional-task/:taskId" element={<FunctionalTask />} />
                        <Route path="/modes" element={<Modes />} />
                        <Route path="/story-translation" element={<StoryTranslation />} />
                        <Route path="/history-category" element={<HistoryCategory />} />
                        <Route path="/tasks" element={<TaskList />} />
                        <Route path="/tasks/:partId/:taskTypeId" element={<TaskExercise />} />
                        <Route path="reports" >
                            <Route index element={<Reports />} />
                            <Route path="all-tasks" element={<AllTasksReport />} />
                            <Route path="functional-tasks" element={<FunctionalTasksReport />} />
                            <Route
                                path=":type/:partId/:taskTypeId"
                                element={<ReportDetails />}
                            />

                            <Route
                                path=":type/:taskId"
                                element={<ReportDetails />}
                            />
                        </Route>
                    </Route>
                </Route>

                <Route element={<AdminProtectedRoutes />}>
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<Students />} />
                        <Route path="faculties" element={<Faculties />} />
                    </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </>

    )
}