
 /* Dependency Concepts:
  
1. The purpose of package.json:
  - Describe your project (name, version, and metadata)
  - Keep track of dependencies and their versions
  - Specify scripts for automating tasks
  - Ensure consistent builds across environments
  
2. Why node_modules should not be in version control:
  - Contains thousands of files
  - Creates massive repository bloat and slow clone/pull operations
  - Dependencies can be regenerated from package.json and package-lock.json
  - Different developers might have different folder structures based on install timing
  
3. How npm install works and its importance:
  - Reads package.json and downloads all listed dependencies to node_modules
  - Creates/updates package-lock.json with exact versions for reproducible installs
  - New team members just run 'npm install' to get started
  - Handles dependency trees automatically (dependencies of dependencies)
 */


const yargs = require('yargs');
const chalk = require('chalk');

const argv = yargs      //configuring yargs to handle command-line arguments
  .option('city', {
    alias: 'c',
    type: 'string',
    demandOption: true,
    describe: 'City name to get weather for'
  })
   .help()
   .alias('help', 'h')
   .argv;

const weatherDatabase = {          //simulating weather data - in a real app, this would come from an API
  'stl': {
    temperature: 32,
    condition: 'Partly Cloudy',
    humidity: 65,
  },
  'fresno': {
    temperature: 59,
    condition: 'Rainy',
    humidity: 85,
  },
  'bilbao': {
    temperature: 78,
    condition: 'Sunny',
    humidity: 55,
  },
  'durango': {
    temperature: 63,
    condition: 'Overcast',
    humidity: 70,
  },
  'smyrna': {
    temperature: 82,
    condition: 'Clear',
    humidity: 45,
  }
};

function getWeatherData(cityName) {        //simulating fetching weather data from an API
  const normalizedCity = cityName.toLowerCase().trim();

  if (weatherDatabase[normalizedCity]) {         //checking if we have data for this city
    return {
      success: true,
      data: weatherDatabase[normalizedCity]
    };
  }
  
  return {            //returning default data for unknown cities
    success: false,
    message: `Weather data not available for ${cityName}. Showing default data.`,
    data: {
      temperature: 70,
      condition: 'Unknown',
      humidity: 50,
    }
  };
}

function displayWeather(cityName, weatherResult) {    //formating and displaying weather information using chalk for styling
  console.log('\n' + chalk.cyan('='.repeat(50)));
  console.log(chalk.bold.blue(`Weather Report for ${cityName.toUpperCase()}`));
  console.log(chalk.cyan('='.repeat(50)));
  
  if (!weatherResult.success) {
    console.log(chalk.yellow(`${weatherResult.message}`));
  }
  
  const {temperature, condition, humidity} = weatherResult.data;
  
  console.log(chalk.white(`Condition: `) + chalk.bold.green(condition));
  console.log(chalk.white(`Temperature: `) + chalk.bold.yellow(`${temperature}°F`));
  console.log(chalk.white(`Humidity: `) + chalk.bold.blue(`${humidity}%`));

  if (temperature > 80) {          //adding some weather-based styling
    console.log(chalk.red.bold('It\'s hot out there! Stay cool!'));
  } else if (temperature < 40) {
    console.log(chalk.blue.bold('Grab a jacket because it\'s cold!'));
  } else {
    console.log(chalk.green('Perfect weather to be outside!'));
  }
  
  console.log(chalk.cyan('='.repeat(50)) + '\n');
}

function main() {        //main application logic
  const cityName = argv.city;
  
  console.log(chalk.gray(`Fetching weather data for ${cityName}...`));
  
  setTimeout(() => {           //simulating API call with a small delay
    const weatherResult = getWeatherData(cityName);
    displayWeather(cityName, weatherResult);
  }, 500);
}

main();