import './index.css'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Footer from './components/Footer/Footer'
import { useState, useEffect} from 'react'
import type { UserData, CardData, PopupConfig } from './types/types'
import { api } from './utils/api'
import CurrentUserContext from './contexts/CurrentUserContext'
import { Routes, Route } from "react-router-dom";
import Login from './components/Login/Login';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute/ProtectedRoute';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { getCurrentUser, signin, signup } from './utils/auth';
import type { UserCredentials } from './interfaces/UserData';
import Register from './components/Register/Register';
import InfoTooltip from './components/InfoTooltip/InfoTooltip';
  

function App() {
    const [currentUserData, setCurrentUserData] = useState<UserData | null>(null)
    const [cards, setCards] = useState<CardData[]>([])
    const [popup, setPopup] = useState<PopupConfig | null>(null)
    const [authFeedback, setAuthFeedback] = useState<"success" | "error" | null>(null)

    const { login, logout, finishLoading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
      const token = localStorage.getItem('auth-token');

      if (!token) {
        finishLoading();
        return;
      }

      getCurrentUser(token)
        .then((user) => login(token, user))
        .catch(() => logout())
        .finally(finishLoading);
    }, [finishLoading, login, logout]);

    const handleLogin = async (credentials: UserCredentials) => {
      try {
        const { token } = await signin(credentials);
        const user = await getCurrentUser(token);
        login(token, user);
        navigate('/');
      } catch {
        setAuthFeedback("error");
      }
    }

    const handleRegister = async ( credentials: UserCredentials) => {
      await signup(credentials);
      setAuthFeedback("success");
    }

    const handleCloseAuthFeedback = () => {
      const wasRegistrationSuccessful = authFeedback === "success";
      setAuthFeedback(null);
      if (wasRegistrationSuccessful) navigate('/signin');
    }

    useEffect (() => {
      (async () => {
        try {
          const [userData, initialCards] = await Promise.all([
            api.getUserInfo(),
            api.getInitialCards()
          ]);
          setCurrentUserData(userData)
          setCards(initialCards)
          
        } catch (error) {
          console.log(error)
        }
      })()
        
    }, [])

    const handleCardLike = async (card: CardData) => {
    const isLiked = card.isLiked;
    try {
    const apiCall = isLiked
      ? api.changeLikeCardStatus(card._id, true)
      : api.changeLikeCardStatus(card._id, false);
    const newCard = await apiCall;
    setCards((state) => state.map((c) => c._id === card._id ? newCard : c));
  } catch (error) {
    console.error(error);
  }
};

const handleCardDelete = async (card: CardData) => {
  try {
    await api.deleteCard(card._id);
    setCards((state) => state.filter((c) => c._id !== card._id));
  } catch (error) {
    console.error(error);
  }
};

const handleUpdateProfile = async (name: string, description: string) => {
  try {
    const updatedUser = await api.editUserInfo({ name, about: description });
    setCurrentUserData(updatedUser);
    handleClosePopup();
  } catch (error) {
    console.error(error);
  }
};

const handleUpdateAvatar = async (avatarUrl: string) => {
  try {
    const updatedUser = await api.updateAvatar({ avatar: avatarUrl });
    setCurrentUserData(updatedUser);
    handleClosePopup();
  } catch (error) {
    console.error(error);
  }
};

const handleAddCard = async (cardData: CardData) => {
  try {
    const newCard = await api.addCard(cardData);
    setCards((state) => [newCard, ...state]);
    handleClosePopup();
  } catch (error) {
    console.error(error);
  }
};


      function handleOpenPopup(popup: PopupConfig): void {
      setPopup(popup)
    }
      function handleClosePopup(): void {
      setPopup(null)
    }



  return (
    <>
    <Routes>
      <Route element={<ProtectedRoute />}>
      <Route 
      path="/" 
      element = {
    <CurrentUserContext.Provider value={{currentUser: currentUserData, handleUpdateProfile, handleUpdateAvatar, handleAddCard }}>
      <div className="page__content">
        <Header />
        <Main
          cards={cards}
          handleOpenPopup={handleOpenPopup}
          handleClosePopup={handleClosePopup}
          popup={popup}
          onCardLike={handleCardLike}
          onCardDelete={handleCardDelete}
        />
        <Footer />
      </div>
    </CurrentUserContext.Provider>
      }
      />
      </Route>
      <Route element={<PublicRoute />}>
        <Route path="/signin" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Register onRegister={handleRegister} />} />
      </Route>
    </Routes>
    <InfoTooltip
      isOpen={authFeedback !== null}
      isSuccess={authFeedback === "success"}
      onClose={handleCloseAuthFeedback}
    />
    </>
  )
}

export default App
