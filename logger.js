var connection = require('./config/databaseConnection');

var con_params = connection.get_selected_con();

module.exports={
    log:log,
    error:error,
    table:table
}

async function log(data,type = 'log'){
    if(con_params.tag != 'production'){
        (type == 'log')? console.log('logger-',new Date() ,'-',data):null;
    }
}

async function table(data, type = null){
    if(con_params.tag != 'production'){
            console.log('logger-',new Date() ,'-');
            if(data && Array.isArray(data)){
                console.table(data);
            }
            else{
                if(data.result && Array.isArray(data.result)){
                    console.table(data.result);
                }else console.log('invalid array',data);
                if(data.status){
                    console.log('status:',data.status);
                }  
            }  
    }
}

async function error(data,type = null){
    console.log(new Date(),'-',data);
}