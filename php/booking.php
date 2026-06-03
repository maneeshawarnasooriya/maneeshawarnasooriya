<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = htmlspecialchars($_POST["name"]);
    $email = htmlspecialchars($_POST["email"]);
    $phone = htmlspecialchars($_POST["phone"]);
    $service = htmlspecialchars($_POST["service"]);
    $date = htmlspecialchars($_POST["date"]);
    $message = htmlspecialchars($_POST["message"]);

    if (
        empty($name) ||
        empty($email) ||
        empty($phone) ||
        empty($service) ||
        empty($date)
    ) {
        echo "Please fill all required fields.";
        exit;
    }

    $bookingData = "Name: $name\n";
    $bookingData .= "Email: $email\n";
    $bookingData .= "Phone: $phone\n";
    $bookingData .= "Service: $service\n";
    $bookingData .= "Date: $date\n";
    $bookingData .= "Message: $message\n";
    $bookingData .= "--------------------------\n";

    file_put_contents("bookings.txt", $bookingData, FILE_APPEND);

    echo "Thank you, $name. Your booking request has been received.";
} else {
    echo "Invalid request.";
}
?>