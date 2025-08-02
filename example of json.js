// print JSON
                        console.log('Print results at this location: ', neighborhood)
                        
                        // wrap in an object
                        const data = {
                            [neighborhood || 'Unknown']: results
                        }

                        // print as json
                        const json = JSON.stringify(data, null, 2)
                        console.log(json)