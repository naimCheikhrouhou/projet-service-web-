package tn.pharmasim;

import java.net.URI;

import org.glassfish.grizzly.http.server.HttpServer;
import org.glassfish.jersey.grizzly2.httpserver.GrizzlyHttpServerFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import tn.pharmasim.config.AppConfig;
import tn.pharmasim.config.MongoConfig;

public class Main {

    private static final Logger LOG = LoggerFactory.getLogger(Main.class);

    public static void main(String[] args) throws InterruptedException {
        URI uri = URI.create(MongoConfig.get("server.base-uri"));
        HttpServer server = GrizzlyHttpServerFactory.createHttpServer(uri, new AppConfig());

        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            server.shutdownNow();
            MongoConfig.close();
        }));

        LOG.info("PharmaSim WS démarré sur {}", uri);
        Thread.currentThread().join();
    }
}