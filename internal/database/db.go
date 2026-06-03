package database

import (
	"cinema-app/internal/models"
	"fmt"
	"log"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB
func InitDB(){
	dsn := "user=postgres host=localhost password=password dbname=cinema_db port=5432 sslmode=disable"
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Ошибка подключения к базе данных")
	}
	fmt.Println("База подключена")

	err = db.AutoMigrate(&models.User{}, &models.Ticket{}, &models.Movie{})
	if err != nil {
		log.Fatal("Ошибка автомиграции данных")
	}
	fmt.Println("Модели мигрированны")	

	DB = db
}