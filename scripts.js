const convertButton= document.querySelector('.convert-button');
const selectCurrency = document.querySelector('.select-currency');
const selectCurrencyToConvert = document.querySelector('.select-currency-to-convert');

function convertValues() {
    const selectCurrency = document.querySelector('.select-currency').value;
    const inputCurrencyValue = document.querySelector('.input-currency').value;
    const selectCurrencyToConvert = document.querySelector('.select-currency-to-convert').value;    
    const currencyValueToConvert= document.querySelector('.currency-value-to-convert');//valor em real a ser convertido
    const currencyValue= document.querySelector('.currency-value');//valor convertido

    if(selectCurrencyToConvert=="real" && selectCurrency == 'dolar') {
        

    const dolarToday = 5.2;
    
    const convertedValue = inputCurrencyValue / dolarToday;
    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(inputCurrencyValue);//Formatação para a moeda Real

    currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(convertedValue);//Formatação para a moeda Dólar
    
}
    if(selectCurrencyToConvert=="real" && selectCurrency == 'euro') {   
        const euroToday = 6.2;
        const convertedValue = inputCurrencyValue / euroToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputCurrencyValue);//Formatação para a moeda Real

        currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'EUR'
        }).format(convertedValue);//Formatação para a moeda Euro

    }
    if(selectCurrencyToConvert=="real" &&selectCurrency == 'libra') {
        const libraToday = 7.2;
        const convertedValue = inputCurrencyValue / libraToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputCurrencyValue);//Formatação para a moeda Libra
        
        currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(convertedValue);//Formatação para a moeda Libra
    }
    if(selectCurrencyToConvert=="real" &&selectCurrency == 'bitcoin') {
        const bitcoinToday = 370000;
        const convertedValue = inputCurrencyValue / bitcoinToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputCurrencyValue);//Formatação para a moeda Real
        currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'BTC'
        }).format(convertedValue);//Formatação para a moeda Bitcoin
    }
    if(selectCurrencyToConvert=="real" && selectCurrency == 'real') {
        const realToday = 1;
        const convertedValue = inputCurrencyValue / realToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputCurrencyValue);//Formatação para a moeda Real
        currencyValue.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(convertedValue);//Formatação para a moeda Real

    }
    if(selectCurrencyToConvert=="dolar" && selectCurrency == 'real') {
        const realToday = 1/5.2;
        const convertedValue = inputCurrencyValue / realToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue);
        currencyValue.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(convertedValue);
    }
    if(selectCurrencyToConvert=="dolar" && selectCurrency == 'euro') {
        const euroDolarToday = 1.2;
        const convertedValue = inputCurrencyValue / euroDolarToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue);
        currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'EUR'
        }).format(convertedValue);
    }
    if(selectCurrencyToConvert=="dolar" && selectCurrency == 'libra') {
        const libraDolarToday = 1.4;
        const convertedValue = inputCurrencyValue / libraDolarToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue);
        currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(convertedValue);
    }
        if(selectCurrencyToConvert=="dolar" && selectCurrency == 'bitcoin') {   
        const bitcoinDolarToday = 68000;
        const convertedValue = inputCurrencyValue / bitcoinDolarToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue);
        currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'BTC'
        }).format(convertedValue);
    }
    if(selectCurrencyToConvert=="dolar" && selectCurrency == 'dolar') {
        const dolarDolarToday = 1;
        const convertedValue = inputCurrencyValue / dolarDolarToday; 
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'       
        }).format(inputCurrencyValue);
        currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(convertedValue);
    }
    if(selectCurrencyToConvert=="euro" && selectCurrency == 'real') {
        const EurorealToday = 1/6.2;
        const convertedValue = inputCurrencyValue / EurorealToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrencyValue);
        currencyValue.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(convertedValue);
    }
        if(selectCurrencyToConvert=="euro" && selectCurrency == 'dolar') {
        const euroDolarToday = 1/1.2;
        const convertedValue = inputCurrencyValue / euroDolarToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrencyValue);
        currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(convertedValue);
    }
    if(selectCurrencyToConvert=="euro" && selectCurrency == 'libra') {
        const euroLibraToday = 1.19;
        const convertedValue = inputCurrencyValue / euroLibraToday;
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrencyValue);
        currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(convertedValue);
    }
        if(selectCurrencyToConvert=="euro" && selectCurrency == 'bitcoin') {
            const euroBitcoinToday = 62605;
            const convertedValue = inputCurrencyValue / euroBitcoinToday;
            currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'EUR'
            }).format(inputCurrencyValue);
            currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'BTC'
            }).format(convertedValue);
        }
        if(selectCurrencyToConvert=="euro" && selectCurrency == 'euro') {
            const euroEuroToday = 1;
            const convertedValue = inputCurrencyValue / euroEuroToday;
            currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'EUR'
            }).format(inputCurrencyValue);
            currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'EUR'
            }).format(convertedValue);
        }
        if(selectCurrencyToConvert=="libra" && selectCurrency == 'real') {
            const libraRealToday = 1/7.2;
            const convertedValue = inputCurrencyValue / libraRealToday;
            currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'GBP'
            }).format(inputCurrencyValue);
            currencyValue.innerHTML = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }).format(convertedValue);
        }
            if(selectCurrencyToConvert=="libra" && selectCurrency == 'dolar') {
            const libraDolarToday = 1/1.4;
            const convertedValue = inputCurrencyValue / libraDolarToday;
            currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'GBP'
            }).format(inputCurrencyValue);
            currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(convertedValue);
        }
        if(selectCurrencyToConvert=="libra" && selectCurrency == 'euro') {
            const libraEuroToday = 1/1.19;
            const convertedValue = inputCurrencyValue / libraEuroToday; 
            currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'GBP'
            }).format(inputCurrencyValue);
            currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'EUR'
            }).format(convertedValue);
        }
        if(selectCurrencyToConvert=="libra" && selectCurrency == 'bitcoin') {
            const libraBitcoinToday = 52600;
            const convertedValue = inputCurrencyValue / libraBitcoinToday;
            currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'GBP'
            }).format(inputCurrencyValue);
            currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'BTC'
            }).format(convertedValue);
        }
        if(selectCurrencyToConvert=="libra" && selectCurrency == 'libra') {
            const libraLibraToday = 1;
            const convertedValue = inputCurrencyValue / libraLibraToday;    
            currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'GBP'
            }).format(inputCurrencyValue);
            currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'GBP'
            }).format(convertedValue);
        }
            if(selectCurrencyToConvert=="bitcoin" && selectCurrency == 'real') {
                const bitcoinRealToday = 1/370000;
                const convertedValue = inputCurrencyValue / bitcoinRealToday;
                currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'BTC'
                }).format(inputCurrencyValue);
                currencyValue.innerHTML = new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                }).format(convertedValue);
            }
                if(selectCurrencyToConvert=="bitcoin" && selectCurrency == 'dolar') {
                const bitcoinDolarToday = 1/68000;
                const convertedValue = inputCurrencyValue / bitcoinDolarToday;
                currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'BTC'
                }).format(inputCurrencyValue);
                currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD'
                }).format(convertedValue);
            }
            if(selectCurrencyToConvert=="bitcoin" && selectCurrency == 'euro') {
                const bitcoinEuroToday = 1/62605;
                const convertedValue = inputCurrencyValue / bitcoinEuroToday;
                currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'BTC'
                }).format(inputCurrencyValue);
                currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
                    style: 'currency',
                    currency: 'EUR'
                }).format(convertedValue);
            }
            if(selectCurrencyToConvert=="bitcoin" && selectCurrency == 'libra') {
                const bitcoinLibraToday = 1/52600;
                const convertedValue = inputCurrencyValue / bitcoinLibraToday;
                currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'BTC'
                }).format(inputCurrencyValue);
                currencyValue.innerHTML = new Intl.NumberFormat('en-GB', {
                    style: 'currency',
                    currency: 'GBP'
                }).format(convertedValue);
            }
            if(selectCurrencyToConvert=="bitcoin" && selectCurrency == 'bitcoin') {
                const bitcoinBitcoinToday = 1;
                const convertedValue = inputCurrencyValue / bitcoinBitcoinToday;    
                currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'BTC'
                }).format(inputCurrencyValue);
                currencyValue.innerHTML = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'BTC'
                }).format(convertedValue);
            }
            
    }


function changeCurrency() {
    
    const p = document.querySelector('.currency-box-converted .currency');
    const img = document.querySelector('.currency-box-converted img');
    if(selectCurrency.value == 'dolar') {        
        img.setAttribute('src', './assets/dolar.png');//muda a imagem para a do Dólar.        
        p.innerHTML = 'Dólar';//muda o nome da moeda para Dólar.
    }
        if(selectCurrency.value == 'euro') {            
            img.setAttribute('src', './assets/euro.png');//muda a imagem para a do Euro.            
            p.innerHTML = 'Euro';//muda o nome da moeda para Euro.
        }
        if(selectCurrency.value == 'real') {
            img.setAttribute('src', './assets/brasil.png');
            p.innerHTML = 'Real';
        }
        if(selectCurrency.value == 'libra') {
            img.setAttribute('src', './assets/libra.png');
            p.innerHTML = 'Libra';
        }
        if(selectCurrency.value == 'bitcoin') {
            img.setAttribute('src', './assets/bitcoin.png');
            p.innerHTML = 'Bitcoin';
        }
        if(selectCurrency.value == 'real') {
            img.setAttribute('src', './assets/brasil.png');
            p.innerHTML = 'Real';
        }
        
        convertValues();//chama a função de conversão para atualizar o valor convertido de acordo com a moeda selecionada.


}
function changeCurrencyToConvert() {
    const selectCurrencyToConvert = document.querySelector('.select-currency-to-convert').value;
    const img = document.querySelector('.currency-box img');
    const p = document.querySelector('.currency-box .currency');
    if(selectCurrencyToConvert == 'real') {
        
        img.setAttribute('src', './assets/brasil.png');
        p.innerHTML = 'Real';
    }
        if(selectCurrencyToConvert == 'dolar') {
            
            img.setAttribute('src', './assets/dolar.png');
            p.innerHTML = 'Dólar';
        }
        if(selectCurrencyToConvert == 'euro') {
           
            img.setAttribute('src', './assets/euro.png');
            p.innerHTML = 'Euro';
        }
        if(selectCurrencyToConvert == 'libra') {
         
            img.setAttribute('src', './assets/libra.png');
            p.innerHTML = 'Libra';
        }
        if(selectCurrencyToConvert == 'bitcoin') {
        
            img.setAttribute('src', './assets/bitcoin.png');
            p.innerHTML = 'Bitcoin';
        }
        convertValues();
        
    }
    

selectCurrencyToConvert.addEventListener('change', changeCurrencyToConvert);
selectCurrency.addEventListener('change', changeCurrency);
convertButton.addEventListener('click', convertValues);





