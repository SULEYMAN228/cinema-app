package models

import "time"

type User struct {
	ID           uint   `gorm:"primaryKey" json:"id"`
	Username     string `gorm:"unique;not null" json:"username"`
	PasswordHash string `gorm:"not null" json:"-"`
	FullName     string `gorm:"not null" json:"full_name"`
	AvatarPath   string `gorm:"default:'images/avatars/default.png'" json:"avatar_path"`

	Tickets []Ticket `gorm:"foreignKey:UserID" json:"tickets"`
}

type Movie struct {
	ID          uint   `gorm:"primaryKey" json:"id"`
	Title       string `gorm:"not null" json:"title"`
	Genre       int    `gorm:"not null" json:"genre"`
	TicketPrice int    `gorm:"not null" json:"ticket_price"`
	AgeRating   int    `gorm:"not null" json:"age_rating"`
	Description string `gorm:"type:text" json:"description"`
	PosterPath  string `gorm:"not null" json:"poster_path"`
}

type Ticket struct {
	ID         uint      `gorm:"primaryKey" json:"id"`
	UserID     uint      `gorm:"not null" json:"user_id"`
	MovieID    uint      `gorm:"not null" json:"movie_id"`
	ShowDate   time.Time `gorm:"not null" json:"show_date"`
	Quantity   int       `gorm:"not null" json:"quantity"`
	TotalPrice int       `gorm:"not null" json:"total_price"`
	Status     string    `gorm:"default:'active'" json:"status"`

	User  User  `gorm:"foreignKey:UserID" json:"-"`
	Movie Movie `gorm:"foreignKey:MovieID" json:"movie"`
}
