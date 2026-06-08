import fastify from "fastify";
import cors from "@fastify/cors";

//cria o servidor com o Fastify
const server = fastify({ logger: true });

//configurações do CORS, como o tipo de requisição e site que pode acessar a API.
server.register(cors, {
    origin:"*",
    methods: ["GET", "POST"],

});

const teams = [
  {
    id: 1,
    name: "McLaren",
    base: "Woking, United Kingdom",
  },
  {
    id: 2,
    name: "Mercedes",
    base: "Brackley, United Kingdom",
  },
  {
    id: 3,
    name: "Red Bull Racing",
    base: "Milton Keynes, United Kingdom",
  },
  {
    id: 4,
    name: "Ferrari",
    base: "Maranello, Italy",
  },
];

const drivers = [
  {
    id: 1,
    name: "Lewis Hamilton",
    team: "Mercedes",
  },
  {
    id: 2,
    name: "Max Verstappen",
    team: "Red Bull Racing",
  },
  {
    id: 3,
    name: "Charles Leclerc",
    team: "Ferrari",
  },
  {
    id: 4,
    name: "Lando Norris",
    team: "McLaren",
  }
];

//get dos times
server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);

  return teams;
});

//get dos pilotos
server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);

  return drivers;
});

//contrato para o id do piloto, de como quero receber nessa rota.
interface DriverParams{
    id: string;
}

//passando uma varaiavel id para pegar um piloto específico
//<{Params: DriverParams}> - define os parametros para o tipo do driverparams, ou seja, o id do piloto
server.get<{Params: DriverParams}>("/drivers/:id", async (request, response) => {

    //fala que o parametro vindo do request é um id.
    const id = parseInt(request.params.id);
    //converte para número e gaurda na variável id.

    //d - variavel para drivers, onde ele busca o id do piloto, e retorna o piloto que tem o id igual ao id passado na rota.
    const driver = drivers.find( d => d.id === id);

    //caso o piloto não seja encontrado, ou seja, o id passado na rota não exista, ele retorna um erro 404.
    if(!driver){
        response.type("application/json").code(404);
        return { message: "Driver not found" };
    }
    //caso o piloto seja encontrado, ele retorna o piloto encontrado.
    else{
         response.type("application/json").code(200);
         return driver;
    }
});

server.listen({ port: 3333 }, () => {
  console.log("Server init");
});
