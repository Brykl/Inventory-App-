package auth

type AuthService interface {
	HashToken() (string, error)
}

type authService struct {
	token       string
	hashedToken string
}

func NewAuthService(token string) AuthService {
	return &authService{token: token}
}
