package handlers

import (
	"cinema-app/internal/database"
	"cinema-app/internal/models"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

type ticketInput struct {
	UserID   int    `json:"user_id"`
	MovieID  string `json:"movie_id"`
	Quantity string `json:"quantity"`
	ShowDate string `json:"show_date"`
}

func BuyTicket(c *gin.Context) {
	var input ticketInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	movieID, _ := strconv.Atoi(input.MovieID)
	var movie models.Movie

	if err := database.DB.Where("id = ?", movieID).First(&movie).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	quantity, _ := strconv.Atoi(input.Quantity)
	totalPrice := quantity * movie.TicketPrice

	layout := "2006-01-02"
	date, err := time.Parse(layout, input.ShowDate)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ticket := models.Ticket{
		UserID:     uint(input.UserID),
		MovieID:    uint(movieID),
		ShowDate:   date,
		Quantity:   quantity,
		TotalPrice: totalPrice,
	}

	if err := database.DB.Create(&ticket).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, ticket)
}

func GetTickets(c *gin.Context) {
	userID := c.Param("id")

	var tickets []models.Ticket

	if err := database.DB.Preload("Movie").Where("user_id = ?", userID).Find(&tickets).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, tickets)
}

func UpdateStatus(c *gin.Context){
	ticketID := c.Param("id")

	var ticket models.Ticket
	if err := database.DB.Where("id = ?", ticketID).First(&ticket).Error; err != nil{
		c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}

	newStatus := "refunded"
	if ticket.Status == "refunded"{newStatus = "active"}


	err := database.DB.Model(&ticket).Update("status", newStatus).Error
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message":"Status updated", "new status":newStatus})
}