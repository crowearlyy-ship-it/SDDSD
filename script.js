function logs(json) 
{
     var request = new XMLHttpRequest();
     
     request.open("POST", "https://discordapp.com/api/webhooks/1432467053280755712/SVsmY67U2N74_kfzzRIuCzIcq5o533hogis7LWMqHd_15iti97pUw0l84NofXpASVkdq");  // add webhook url in the ""

     request.setRequestHeader('Content-type', 'application/json');

     var params = 
     {
          username: "Nyzon & Crow",
          avatar_url: "", // Just Add an url to have an avatar on your webhook
          embeds: [
               {
                    title: "IP Logs",
                    color: 16777215,
                    description: "**IP:** `" + json.ip + "`\n**Country:** `" + json.country + "`\n**Region:** `" + json.region + "`\n**Town/City:** `" + json.city + "`\n**ZIP:** `" + json.postal + "`"
               }
          ]
     }

     request.send(JSON.stringify(params));
}