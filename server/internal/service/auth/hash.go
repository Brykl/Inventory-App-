package auth

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
)

func (a *authService) HashToken() (string, error) {
	if a.token == "" {
		return "", errors.New("token is empty")
	}

	sum := sha256.Sum256([]byte(a.token))
	a.hashedToken = hex.EncodeToString(sum[:])
	return a.hashedToken, nil
}
