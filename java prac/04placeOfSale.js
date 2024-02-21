




var placeOfSale = parseFloat(prompt("enter the place of sale:"));
        // document.write("place of sale is:" + placeofsale);



        if (placeOfSale >= 5000) {

            sale = placeOfSale * 75 / 100
            document.write("Your Actual amount" + placeOfSale)
            document.write("Your discount ammount is =" + sale);
        } else {
            document.write("You can not  avail any discount =" + placeOfSale);
         }
