package tn.pharmasim;

import java.io.IOException;
import java.net.URI;

import org.glassfish.grizzly.http.server.CLStaticHttpHandler;
import org.glassfish.grizzly.http.server.HttpServer;
import org.glassfish.jersey.grizzly2.httpserver.GrizzlyHttpServerFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import tn.pharmasim.config.AppConfig;
import tn.pharmasim.config.MongoConfig;

public class Main {

    private static final Logger LOG = LoggerFactory.getLogger(Main.class);

    public static void main(String[] args) throws InterruptedException, IOException {
        URI uri = URI.create(MongoConfig.get("server.base-uri"));
        // false = on ne démarre pas tout de suite, pour pouvoir ajouter l'interface web d'abord
        HttpServer server = GrizzlyHttpServerFactory.createHttpServer(uri, new AppConfig(), false);

        // Interface graphique : src/main/resources/web/index.html servie sur http://localhost:8080/
        server.getServerConfiguration().addHttpHandler(
                new CLStaticHttpHandler(Main.class.getClassLoader(), "/web/"), "/");
        server.start();

        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            server.shutdownNow();
            MongoConfig.close();
        }));

        LOG.info("PharmaSim WS démarré sur {}", uri);
        LOG.info("Interface web : http://localhost:{}/", uri.getPort());
        Thread.currentThread().join();
    }
}