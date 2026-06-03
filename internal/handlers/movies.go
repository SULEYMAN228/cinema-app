package handlers

import (
	"cinema-app/internal/database"
	"cinema-app/internal/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetMovies(c *gin.Context){
	genre := c.Query("genre")
	ageRating := c.Query("age_rating")
	sortPrice := c.Query("sort")

	query := database.DB

	if genre != ""{
		query = query.Where("genre = ?", genre)
	}
	if ageRating != "" {
		query = query.Where("age_rating <= ?", ageRating)
	}
	if sortPrice != "" {
		query = query.Order("ticket_price " + sortPrice)
	}

	var movies []models.Movie
	if err := query.Find(&movies).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error":err.Error()})
		return
	}

	c.JSON(http.StatusOK, movies)
}